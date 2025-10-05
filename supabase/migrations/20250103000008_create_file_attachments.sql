-- File Attachments Table
-- This migration creates a table to track file attachments in messages

-- Create file_attachments table
CREATE TABLE IF NOT EXISTS file_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id UUID NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  mime_type TEXT NOT NULL,
  thumbnail_url TEXT,
  storage_path TEXT NOT NULL,
  uploaded_by UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  channel_id UUID REFERENCES channels(id) ON DELETE CASCADE,
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Add indexes for better query performance
CREATE INDEX idx_file_attachments_message_id ON file_attachments(message_id);
CREATE INDEX idx_file_attachments_uploaded_by ON file_attachments(uploaded_by);
CREATE INDEX idx_file_attachments_workspace_id ON file_attachments(workspace_id);
CREATE INDEX idx_file_attachments_channel_id ON file_attachments(channel_id);
CREATE INDEX idx_file_attachments_conversation_id ON file_attachments(conversation_id);
CREATE INDEX idx_file_attachments_created_at ON file_attachments(created_at DESC);
CREATE INDEX idx_file_attachments_mime_type ON file_attachments(mime_type);

-- Add comments for documentation
COMMENT ON TABLE file_attachments IS 'Stores metadata for file attachments in messages';
COMMENT ON COLUMN file_attachments.id IS 'Unique identifier for the attachment';
COMMENT ON COLUMN file_attachments.message_id IS 'Reference to the message this file is attached to';
COMMENT ON COLUMN file_attachments.file_name IS 'Original name of the uploaded file';
COMMENT ON COLUMN file_attachments.file_url IS 'Public URL to access the file';
COMMENT ON COLUMN file_attachments.file_type IS 'File extension (e.g., jpg, pdf, docx)';
COMMENT ON COLUMN file_attachments.file_size IS 'Size of the file in bytes';
COMMENT ON COLUMN file_attachments.mime_type IS 'MIME type of the file';
COMMENT ON COLUMN file_attachments.thumbnail_url IS 'URL to thumbnail image (for images/videos)';
COMMENT ON COLUMN file_attachments.storage_path IS 'Path in storage bucket';
COMMENT ON COLUMN file_attachments.uploaded_by IS 'User who uploaded the file';
COMMENT ON COLUMN file_attachments.workspace_id IS 'Workspace context (optional)';
COMMENT ON COLUMN file_attachments.channel_id IS 'Channel context (if message is in a channel)';
COMMENT ON COLUMN file_attachments.conversation_id IS 'Conversation context (if message is in a DM)';

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_file_attachments_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_file_attachments_timestamp
BEFORE UPDATE ON file_attachments
FOR EACH ROW
EXECUTE FUNCTION update_file_attachments_updated_at();

-- Enable Row Level Security
ALTER TABLE file_attachments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for file_attachments

-- Policy: Users can view attachments in channels they are members of
CREATE POLICY "Users can view attachments in their channels"
ON file_attachments
FOR SELECT
TO authenticated
USING (
  -- If it's a channel message, check channel membership
  (channel_id IS NOT NULL AND EXISTS (
    SELECT 1 FROM channel_members
    WHERE channel_members.channel_id = file_attachments.channel_id
    AND channel_members.user_id = auth.uid()
  ))
  OR
  -- If it's a DM, check if user is part of the conversation
  (conversation_id IS NOT NULL AND EXISTS (
    SELECT 1 FROM conversations
    WHERE conversations.id = file_attachments.conversation_id
    AND (conversations.user1_id = auth.uid() OR conversations.user2_id = auth.uid())
  ))
  OR
  -- User uploaded the file
  uploaded_by = auth.uid()
);

-- Policy: Users can insert attachments if they can send messages
CREATE POLICY "Users can create attachments for their messages"
ON file_attachments
FOR INSERT
TO authenticated
WITH CHECK (
  uploaded_by = auth.uid() AND
  (
    -- Check if user can send message in channel
    (channel_id IS NOT NULL AND EXISTS (
      SELECT 1 FROM channel_members
      WHERE channel_members.channel_id = file_attachments.channel_id
      AND channel_members.user_id = auth.uid()
    ))
    OR
    -- Check if user is part of conversation
    (conversation_id IS NOT NULL AND EXISTS (
      SELECT 1 FROM conversations
      WHERE conversations.id = file_attachments.conversation_id
      AND (conversations.user1_id = auth.uid() OR conversations.user2_id = auth.uid())
    ))
  )
);

-- Policy: Users can delete their own attachments
CREATE POLICY "Users can delete their own attachments"
ON file_attachments
FOR DELETE
TO authenticated
USING (uploaded_by = auth.uid());

-- Policy: Users can update their own attachments (for metadata updates)
CREATE POLICY "Users can update their own attachments"
ON file_attachments
FOR UPDATE
TO authenticated
USING (uploaded_by = auth.uid())
WITH CHECK (uploaded_by = auth.uid());

-- Create a function to get total storage used by a user
CREATE OR REPLACE FUNCTION get_user_storage_usage(user_id UUID)
RETURNS BIGINT AS $$
  SELECT COALESCE(SUM(file_size), 0)
  FROM file_attachments
  WHERE uploaded_by = user_id;
$$ LANGUAGE SQL STABLE;

-- Create a function to get total storage used by a workspace
CREATE OR REPLACE FUNCTION get_workspace_storage_usage(workspace_id_param UUID)
RETURNS BIGINT AS $$
  SELECT COALESCE(SUM(file_size), 0)
  FROM file_attachments
  WHERE workspace_id = workspace_id_param;
$$ LANGUAGE SQL STABLE;

-- Grant execute permissions on functions
GRANT EXECUTE ON FUNCTION get_user_storage_usage(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION get_workspace_storage_usage(UUID) TO authenticated;
