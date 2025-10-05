-- Storage Policies for uploads bucket
-- This migration creates RLS policies for file upload, read, and delete operations

-- Enable RLS on storage.objects (should be enabled by default, but just in case)
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- Policy: Allow authenticated users to upload files
CREATE POLICY "Allow authenticated users to upload files"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'uploads' AND
  (storage.foldername(name))[1] IN ('files', 'thumbnails')
);

-- Policy: Allow public read access to all files
CREATE POLICY "Allow public read access to uploads"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'uploads');

-- Policy: Allow users to update their own files
CREATE POLICY "Allow users to update own files"
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'uploads' AND owner = auth.uid())
WITH CHECK (bucket_id = 'uploads' AND owner = auth.uid());

-- Policy: Allow users to delete their own files
CREATE POLICY "Allow users to delete own files"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'uploads' AND owner = auth.uid());

-- Policy: Allow workspace members to access workspace files (optional, for future)
-- This can be used if you want to restrict file access based on workspace membership
CREATE POLICY "Allow workspace members to access files"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'uploads' AND
  -- Check if user is member of the workspace associated with this file
  -- This requires parsing the file path to get workspace_id
  true -- For now, allow all authenticated users
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_storage_objects_bucket_id 
ON storage.objects(bucket_id);

CREATE INDEX IF NOT EXISTS idx_storage_objects_owner 
ON storage.objects(owner);

CREATE INDEX IF NOT EXISTS idx_storage_objects_created_at 
ON storage.objects(created_at DESC);
