import { clsx } from "clsx";
import { User } from "lucide-react";

export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  status?: "online" | "away" | "do_not_disturb" | "offline";
  className?: string;
}

export function Avatar({
  src,
  alt = "User avatar",
  size = "md",
  status,
  className,
}: AvatarProps) {
  const sizeClasses = {
    xs: "w-6 h-6",
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  const statusColors = {
    online: "bg-green-500",
    away: "bg-yellow-500",
    do_not_disturb: "bg-red-500",
    offline: "bg-gray-400",
  };

  const statusSizes = {
    xs: "w-1.5 h-1.5",
    sm: "w-2 h-2",
    md: "w-2.5 h-2.5",
    lg: "w-3 h-3",
    xl: "w-4 h-4",
  };

  return (
    <div className={clsx("relative inline-block", className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className={clsx(
            sizeClasses[size],
            "rounded-full object-cover"
          )}
        />
      ) : (
        <div
          className={clsx(
            sizeClasses[size],
            "rounded-full bg-gray-200 flex items-center justify-center"
          )}
        >
          <User className={clsx(
            size === "xs" ? "w-3 h-3" : 
            size === "sm" ? "w-4 h-4" :
            size === "md" ? "w-5 h-5" :
            size === "lg" ? "w-6 h-6" : "w-8 h-8",
            "text-gray-500"
          )} />
        </div>
      )}
      {status && (
        <span
          className={clsx(
            statusSizes[size],
            statusColors[status],
            "absolute bottom-0 right-0 rounded-full border-2 border-white"
          )}
        />
      )}
    </div>
  );
}
