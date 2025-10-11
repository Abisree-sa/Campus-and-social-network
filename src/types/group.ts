import { User } from "./user";

/**
 * Group visibility settings
 */
export enum GroupVisibility {
  PUBLIC = "public",        // Visible to everyone, anyone can join
  PRIVATE = "private",      // Only visible to members, requires invitation
  RESTRICTED = "restricted" // Visible to everyone, but joining requires approval
}

/**
 * Group member role
 */
export enum GroupMemberRole {
  OWNER = "owner",           // Can manage all group settings and members
  ADMIN = "admin",           // Can manage content and some settings
  MODERATOR = "moderator",   // Can moderate content
  MEMBER = "member"          // Regular member
}

/**
 * Group post type
 */
export enum GroupPostType {
  ANNOUNCEMENT = "announcement",
  DISCUSSION = "discussion",
  EVENT = "event",
  QUESTION = "question",
  RESOURCE = "resource"
}

/**
 * Base group interface
 */
export interface Group {
  id: string;
  name: string;
  description: string;
  coverImage?: string;
  category: string;
  department?: string;
  visibility: GroupVisibility;
  memberCount: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string; // User ID of the creator
  tags?: string[];
  isOfficial?: boolean; // Whether this is an official campus group
}

/**
 * Group with members
 */
export interface GroupWithMembers extends Group {
  members: GroupMember[];
}

/**
 * Group membership
 */
export interface GroupMember {
  id: string;
  groupId: string;
  userId: string;
  role: GroupMemberRole;
  joinedAt: string;
  user?: User; // Populated user data when needed
}

/**
 * Group membership request
 */
export interface GroupMembershipRequest {
  id: string;
  groupId: string;
  userId: string;
  message?: string;
  requestedAt: string;
  status: "pending" | "approved" | "rejected";
  user?: User; // Populated user data when needed
}

/**
 * Group post
 */
export interface GroupPost {
  id: string;
  groupId: string;
  authorId: string;
  type: GroupPostType;
  title?: string;
  content: string;
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
  likes: number;
  comments: number;
  isPinned?: boolean;
  author?: User; // Populated user data when needed
}

/**
 * Group post comment
 */
export interface GroupPostComment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  likes: number;
  author?: User; // Populated user data when needed
}

/**
 * Parameters for creating a new group
 */
export interface CreateGroupParams {
  name: string;
  description: string;
  coverImage?: string;
  category: string;
  department?: string;
  visibility: GroupVisibility;
  tags?: string[];
  isOfficial?: boolean;
}

/**
 * Parameters for updating a group
 */
export interface UpdateGroupParams {
  name?: string;
  description?: string;
  coverImage?: string;
  category?: string;
  department?: string;
  visibility?: GroupVisibility;
  tags?: string[];
  isOfficial?: boolean;
}