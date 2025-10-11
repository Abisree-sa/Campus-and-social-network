import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronDown, MoreVertical, Shield, Star, User, UserCog, UserMinus, UsersRound } from "lucide-react";
import { GroupMember, GroupMemberRole } from "@/types/group";
import { useAuth } from "@/contexts/AuthContext";

interface GroupMemberListProps {
  members: GroupMember[];
  groupId: string;
  isCurrentUserAdmin?: boolean;
  onUpdateRole?: (memberId: string, userId: string, role: GroupMemberRole) => void;
  onRemoveMember?: (memberId: string, userId: string) => void;
  className?: string;
}

const GroupMemberList = React.memo(({
  members,
  groupId,
  isCurrentUserAdmin = false,
  onUpdateRole,
  onRemoveMember,
  className = ""
}: GroupMemberListProps) => {
  const { user: currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [showActions, setShowActions] = useState<string | null>(null);
  const [roleFilter, setRoleFilter] = useState<GroupMemberRole | "all">("all");

  // Filter members based on search term and role filter
  const filteredMembers = members.filter((member) => {
    const nameMatch = member.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) || false;
    const roleMatch = roleFilter === "all" || member.role === roleFilter;
    return nameMatch && roleMatch;
  });

  // Get role icon based on member role
  const getRoleIcon = (role: GroupMemberRole) => {
    switch (role) {
      case GroupMemberRole.OWNER:
        return <Shield className="text-primary-600 dark:text-primary-400" size={16} />;
      case GroupMemberRole.ADMIN:
        return <Star className="text-amber-500" size={16} />;
      case GroupMemberRole.MODERATOR:
        return <UserCog className="text-green-500" size={16} />;
      default:
        return <User className="text-gray-400" size={16} />;
    }
  };

  // Format join date
  const formatJoinDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Toggle actions menu for a member
  const toggleActions = (memberId: string) => {
    setShowActions(showActions === memberId ? null : memberId);
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow ${className}`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <UsersRound size={20} className="mr-2 text-primary-600 dark:text-primary-400" />
          Members ({members.length})
        </h3>
      </div>

      {/* Search and filter */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="relative">
          <select
            className="w-full pl-4 pr-10 py-2 appearance-none border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as GroupMemberRole | "all")}
          >
            <option value="all">All Roles</option>
            <option value={GroupMemberRole.OWNER}>Owners</option>
            <option value={GroupMemberRole.ADMIN}>Admins</option>
            <option value={GroupMemberRole.MODERATOR}>Moderators</option>
            <option value={GroupMemberRole.MEMBER}>Members</option>
          </select>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <ChevronDown size={16} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* Members list */}
      <div className="overflow-hidden">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredMembers.length > 0 ? (
            filteredMembers.map((member) => (
              <li key={member.id} className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-750">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {/* Member avatar */}
                    <div className="h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-800 flex items-center justify-center mr-3">
                      {member.user?.profileImage ? (
                        <img 
                          src={member.user.profileImage} 
                          alt={member.user.name || "User"} 
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <User size={20} className="text-primary-600 dark:text-primary-400" />
                      )}
                    </div>
                    
                    {/* Member details */}
                    <div className="flex-1 min-w-0">
                      <Link to={`/profile/${member.userId}`} className="hover:text-primary-600 dark:hover:text-primary-400">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                          {member.user?.name || "Unknown User"}
                          {member.userId === currentUser?.id && " (You)"}
                        </p>
                      </Link>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Joined {formatJoinDate(member.joinedAt)}
                      </p>
                    </div>
                  </div>
                  
                  {/* Role & Actions */}
                  <div className="flex items-center">
                    <div className="flex items-center mr-3 px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700">
                      {getRoleIcon(member.role)}
                      <span className="ml-1 text-xs font-medium capitalize text-gray-700 dark:text-gray-300">
                        {member.role.toLowerCase()}
                      </span>
                    </div>
                    
                    {/* Actions dropdown (for admins) */}
                    {isCurrentUserAdmin && member.role !== GroupMemberRole.OWNER && member.userId !== currentUser?.id && (
                      <div className="relative">
                        <button 
                          onClick={() => toggleActions(member.id)}
                          className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                          aria-label="Member options"
                        >
                          <MoreVertical size={16} className="text-gray-500 dark:text-gray-400" />
                        </button>
                        
                        {showActions === member.id && (
                          <div className="absolute right-0 z-10 mt-1 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                            <div className="py-1">
                              {/* Change role options */}
                              {member.role !== GroupMemberRole.ADMIN && (
                                <button
                                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                                  onClick={() => {
                                    if (onUpdateRole) {
                                      onUpdateRole(member.id, member.userId, GroupMemberRole.ADMIN);
                                      setShowActions(null);
                                    }
                                  }}
                                >
                                  <Star size={16} className="mr-2" />
                                  Make Admin
                                </button>
                              )}
                              
                              {member.role !== GroupMemberRole.MODERATOR && (
                                <button
                                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                                  onClick={() => {
                                    if (onUpdateRole) {
                                      onUpdateRole(member.id, member.userId, GroupMemberRole.MODERATOR);
                                      setShowActions(null);
                                    }
                                  }}
                                >
                                  <UserCog size={16} className="mr-2" />
                                  Make Moderator
                                </button>
                              )}
                              
                              {member.role !== GroupMemberRole.MEMBER && (
                                <button
                                  className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                                  onClick={() => {
                                    if (onUpdateRole) {
                                      onUpdateRole(member.id, member.userId, GroupMemberRole.MEMBER);
                                      setShowActions(null);
                                    }
                                  }}
                                >
                                  <User size={16} className="mr-2" />
                                  Remove Special Role
                                </button>
                              )}
                              
                              {/* Remove member option */}
                              <button
                                className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                                onClick={() => {
                                  if (onRemoveMember) {
                                    onRemoveMember(member.id, member.userId);
                                    setShowActions(null);
                                  }
                                }}
                              >
                                <UserMinus size={16} className="mr-2" />
                                Remove from Group
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
              {searchTerm || roleFilter !== "all" ? 
                "No members found matching your filters" : 
                "This group doesn't have any members yet"}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
});

export default GroupMemberList;