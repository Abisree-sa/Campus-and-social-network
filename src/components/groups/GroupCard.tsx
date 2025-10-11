import React from "react";
import { Link } from "react-router-dom";
import { Users, Shield, Lock, Globe } from "lucide-react";
import { Group, GroupVisibility } from "@/types/group";

interface GroupCardProps {
  group: Group;
  className?: string;
}

const GroupCard = React.memo(({ group, className = "" }: GroupCardProps) => {
  // Determine visibility icon
  const renderVisibilityIcon = () => {
    switch (group.visibility) {
      case GroupVisibility.PUBLIC:
        return <Globe size={16} className="text-green-600" />;
      case GroupVisibility.PRIVATE:
        return <Lock size={16} className="text-red-600" />;
      case GroupVisibility.RESTRICTED:
        return <Shield size={16} className="text-amber-600" />;
      default:
        return <Globe size={16} className="text-green-600" />;
    }
  };

  // Format date to human-readable format
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Link 
      to={`/groups/${group.id}`}
      className={`flex flex-col h-full bg-white dark:bg-gray-800 rounded-card shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden ${className}`}
    >
      {/* Cover Image */}
      <div className="h-32 overflow-hidden bg-gradient-to-r from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800">
        {group.coverImage ? (
          <img 
            src={group.coverImage} 
            alt={`${group.name} cover`} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <Users size={48} className="text-primary-300 dark:text-primary-700" />
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="flex flex-col flex-grow p-4">
        {/* Group Name and Official Badge */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-display text-lg font-semibold text-gray-900 dark:text-white truncate">
            {group.name}
          </h3>
          {group.isOfficial && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-100">
              <Shield size={12} className="mr-1" />
              Official
            </span>
          )}
        </div>
        
        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {group.description}
        </p>
        
        {/* Tags */}
        {group.tags && group.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {group.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index} 
                className="px-2 py-0.5 bg-secondary-100 text-secondary-800 dark:bg-secondary-800 dark:text-secondary-100 rounded text-xs font-medium"
              >
                {tag}
              </span>
            ))}
            {group.tags.length > 3 && (
              <span className="px-2 py-0.5 bg-secondary-100 text-secondary-800 dark:bg-secondary-800 dark:text-secondary-100 rounded text-xs font-medium">
                +{group.tags.length - 3}
              </span>
            )}
          </div>
        )}
        
        {/* Metadata */}
        <div className="mt-auto pt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center">
            {renderVisibilityIcon()}
            <span className="ml-1 capitalize">{group.visibility}</span>
          </div>
          
          <div className="flex items-center">
            <Users size={14} className="mr-1" />
            <span>{group.memberCount} members</span>
          </div>
          
          <div>
            Created {formatDate(group.createdAt)}
          </div>
        </div>
      </div>
    </Link>
  );
});

export default GroupCard;