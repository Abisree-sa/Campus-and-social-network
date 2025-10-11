import React, { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { MessageSquare, MoreHorizontal, ThumbsUp, PinOff, Pin, Trash2, Flag } from "lucide-react";
import { GroupPost as GroupPostType, GroupPostType as PostType } from "@/types/group";

interface GroupPostProps {
  post: GroupPostType;
  currentUserId: string | null;
  isAdmin: boolean;
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onTogglePin?: (postId: string, isPinned: boolean) => void;
  onDelete?: (postId: string) => void;
  onReport?: (postId: string) => void;
  className?: string;
}

const GroupPost = React.memo(({
  post,
  currentUserId,
  isAdmin,
  onLike,
  onComment,
  onTogglePin,
  onDelete,
  onReport,
  className = ""
}: GroupPostProps) => {
  const [showActions, setShowActions] = useState(false);

  // Get post type badge color
  const getPostTypeBadge = () => {
    switch (post.type) {
      case PostType.ANNOUNCEMENT:
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100";
      case PostType.DISCUSSION:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100";
      case PostType.EVENT:
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100";
      case PostType.QUESTION:
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100";
      case PostType.RESOURCE:
        return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100";
    }
  };

  // Format post date
  const formatPostDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      return "some time ago";
    }
  };

  // Check if the current user is the author
  const isAuthor = currentUserId === post.authorId;

  // Toggle actions menu
  const toggleActions = () => {
    setShowActions(!showActions);
  };

  // Handle post likes
  const handleLike = () => {
    if (onLike) {
      onLike(post.id);
    }
  };

  // Handle comment click
  const handleComment = () => {
    if (onComment) {
      onComment(post.id);
    }
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden ${post.isPinned ? "border-l-4 border-primary-500" : ""} ${className}`}>
      {/* Post Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center">
          {/* Author Avatar */}
          <div className="h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-800 flex items-center justify-center mr-3">
            {post.author?.profileImage ? (
              <img 
                src={post.author.profileImage} 
                alt={post.author.name || "User"} 
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <span className="text-primary-700 dark:text-primary-300 font-medium text-sm">
                {post.author?.name?.charAt(0) || "U"}
              </span>
            )}
          </div>
          
          {/* Author Info & Post Type */}
          <div>
            <div className="flex items-center">
              <span className="font-medium text-gray-900 dark:text-white">
                {post.author?.name || "Unknown User"}
              </span>
              
              {post.isPinned && (
                <span className="ml-2 flex items-center text-xs text-primary-600 dark:text-primary-400">
                  <Pin size={12} className="mr-0.5" /> Pinned
                </span>
              )}
            </div>
            
            <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
              <span>{formatPostDate(post.createdAt)}</span>
              <span className="mx-1">•</span>
              <span className={`px-1.5 py-0.5 rounded-full text-xs font-medium ${getPostTypeBadge()}`}>
                {post.type.charAt(0).toUpperCase() + post.type.slice(1).toLowerCase()}
              </span>
            </div>
          </div>
        </div>
        
        {/* Actions Menu */}
        {(isAuthor || isAdmin) && (
          <div className="relative">
            <button 
              onClick={toggleActions}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
              aria-label="Post options"
            >
              <MoreHorizontal size={18} className="text-gray-500 dark:text-gray-400" />
            </button>
            
            {showActions && (
              <div className="absolute right-0 z-10 mt-1 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div className="py-1">
                  {isAdmin && (
                    <button
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => {
                        if (onTogglePin) {
                          onTogglePin(post.id, !post.isPinned);
                          setShowActions(false);
                        }
                      }}
                    >
                      {post.isPinned ? (
                        <>
                          <PinOff size={16} className="mr-2" />
                          Unpin Post
                        </>
                      ) : (
                        <>
                          <Pin size={16} className="mr-2" />
                          Pin Post
                        </>
                      )}
                    </button>
                  )}
                  
                  {(isAuthor || isAdmin) && (
                    <button
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => {
                        if (onDelete) {
                          onDelete(post.id);
                          setShowActions(false);
                        }
                      }}
                    >
                      <Trash2 size={16} className="mr-2" />
                      Delete Post
                    </button>
                  )}
                  
                  {!isAuthor && !isAdmin && (
                    <button
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => {
                        if (onReport) {
                          onReport(post.id);
                          setShowActions(false);
                        }
                      }}
                    >
                      <Flag size={16} className="mr-2" />
                      Report Post
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Post Content */}
      <div className="px-4 py-3">
        {post.title && (
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {post.title}
          </h3>
        )}
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
            {post.content}
          </p>
        </div>
        
        {/* Post Attachments */}
        {post.attachments && post.attachments.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {post.attachments.map((attachment, index) => (
              <a 
                key={index} 
                href={attachment} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-100 dark:bg-gray-700 p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <div className="text-xs truncate text-gray-700 dark:text-gray-300">
                  {attachment.split('/').pop()}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
      
      {/* Post Actions */}
      <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button 
            onClick={handleLike}
            className="flex items-center space-x-1 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 focus:outline-none"
          >
            <ThumbsUp size={18} />
            <span>{post.likes > 0 ? post.likes : ""}</span>
          </button>
          
          <button 
            onClick={handleComment}
            className="flex items-center space-x-1 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 focus:outline-none"
          >
            <MessageSquare size={18} />
            <span>{post.comments > 0 ? post.comments : ""}</span>
          </button>
        </div>
        
        {/* Updated/Created time if different */}
        {post.updatedAt !== post.createdAt && (
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Edited {formatPostDate(post.updatedAt)}
          </div>
        )}
      </div>
    </div>
  );
});

export default GroupPost;