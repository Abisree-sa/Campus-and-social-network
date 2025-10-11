import axios from "axios";
import { 
  Group, 
  GroupWithMembers, 
  GroupMember, 
  GroupMemberRole, 
  GroupPost, 
  GroupPostComment,
  GroupMembershipRequest, 
  CreateGroupParams,
  UpdateGroupParams 
} from "@/types/group";

const API_URL = process.env.REACT_APP_API_URL || "https://api.campussocial.edu";

/**
 * Service for handling group-related API requests
 */
export const groupService = {
  /**
   * Get all groups with optional filters
   */
  async getGroups(filters?: {
    category?: string,
    department?: string,
    search?: string,
    isOfficial?: boolean,
    page?: number,
    limit?: number
  }): Promise<Group[]> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/groups`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: filters
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching groups:", error);
      throw error;
    }
  },

  /**
   * Get a single group by ID with full details
   */
  async getGroupById(groupId: string): Promise<GroupWithMembers> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/groups/${groupId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Create a new group
   */
  async createGroup(groupData: CreateGroupParams): Promise<Group> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(`${API_URL}/groups`, groupData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      return response.data;
    } catch (error) {
      console.error("Error creating group:", error);
      throw error;
    }
  },

  /**
   * Update an existing group
   */
  async updateGroup(groupId: string, groupData: UpdateGroupParams): Promise<Group> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(`${API_URL}/groups/${groupId}`, groupData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error updating group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Delete a group
   */
  async deleteGroup(groupId: string): Promise<void> {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/groups/${groupId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    } catch (error) {
      console.error(`Error deleting group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Get all members of a group
   */
  async getGroupMembers(groupId: string): Promise<GroupMember[]> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/groups/${groupId}/members`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching members for group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Join a group
   */
  async joinGroup(groupId: string, message?: string): Promise<GroupMember | GroupMembershipRequest> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(`${API_URL}/groups/${groupId}/members`, 
        { message },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error(`Error joining group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Leave a group
   */
  async leaveGroup(groupId: string): Promise<void> {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/groups/${groupId}/members/me`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    } catch (error) {
      console.error(`Error leaving group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Update a member's role in a group
   */
  async updateMemberRole(groupId: string, userId: string, role: GroupMemberRole): Promise<GroupMember> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.patch(`${API_URL}/groups/${groupId}/members/${userId}`, 
        { role },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error(`Error updating role for member ${userId} in group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Remove a member from a group
   */
  async removeMember(groupId: string, userId: string): Promise<void> {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/groups/${groupId}/members/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    } catch (error) {
      console.error(`Error removing member ${userId} from group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Get all membership requests for a group
   */
  async getMembershipRequests(groupId: string): Promise<GroupMembershipRequest[]> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/groups/${groupId}/requests`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching membership requests for group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Respond to a membership request
   */
  async respondToRequest(groupId: string, requestId: string, approve: boolean): Promise<void> {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(`${API_URL}/groups/${groupId}/requests/${requestId}`, 
        { status: approve ? "approved" : "rejected" },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );
    } catch (error) {
      console.error(`Error responding to membership request ${requestId}:`, error);
      throw error;
    }
  },

  /**
   * Get posts from a group
   */
  async getGroupPosts(groupId: string): Promise<GroupPost[]> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/groups/${groupId}/posts`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching posts for group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Create a post in a group
   */
  async createPost(groupId: string, postData: {
    type: string,
    title?: string,
    content: string,
    attachments?: string[]
  }): Promise<GroupPost> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(`${API_URL}/groups/${groupId}/posts`, postData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error creating post in group ${groupId}:`, error);
      throw error;
    }
  },

  /**
   * Delete a post
   */
  async deletePost(groupId: string, postId: string): Promise<void> {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/groups/${groupId}/posts/${postId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    } catch (error) {
      console.error(`Error deleting post ${postId}:`, error);
      throw error;
    }
  },

  /**
   * Pin or unpin a post
   */
  async togglePinPost(groupId: string, postId: string, isPinned: boolean): Promise<GroupPost> {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.patch(`${API_URL}/groups/${groupId}/posts/${postId}`, 
        { isPinned },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error(`Error toggling pin for post ${postId}:`, error);
      throw error;
    }
  }
};

export default groupService;