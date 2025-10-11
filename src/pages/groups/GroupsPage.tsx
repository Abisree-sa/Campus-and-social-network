import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Search, 
  Filter, 
  UserPlus, 
  ChevronDown, 
  X, 
  Info, 
  UsersRound, 
  Shield 
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Group, GroupVisibility } from "@/types/group";
import groupService from "@/services/groupService";
import GroupCard from "@/components/groups/GroupCard";

// Categories and departments for filters
const CATEGORIES = [
  "Academic", 
  "Social", 
  "Professional", 
  "Cultural", 
  "Sports", 
  "Technology",
  "Arts",
  "Community Service"
];

const DEPARTMENTS = [
  "Computer Science",
  "Engineering",
  "Business",
  "Arts & Humanities",
  "Social Sciences",
  "Natural Sciences",
  "Medicine",
  "Law"
];

const GroupsPage = React.memo(() => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [groups, setGroups] = useState<Group[]>([]);
  
  // Filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [onlyOfficial, setOnlyOfficial] = useState(false);
  const [visibilityFilter, setVisibilityFilter] = useState<GroupVisibility | "all">("all");
  const [sortBy, setSortBy] = useState<"newest" | "popular" | "alphabetical">("newest");
  
  // Fetch groups on component mount
  useEffect(() => {
    fetchGroups();
  }, []);

  // Fetch groups from API
  const fetchGroups = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await groupService.getGroups();
      setGroups(data);
    } catch (err) {
      console.error("Failed to fetch groups:", err);
      setError("Failed to load groups. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Toggle category in filter
  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
  };

  // Toggle department in filter
  const toggleDepartment = (department: string) => {
    setSelectedDepartments(prev => 
      prev.includes(department) 
        ? prev.filter(d => d !== department) 
        : [...prev, department]
    );
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
    setSelectedDepartments([]);
    setOnlyOfficial(false);
    setVisibilityFilter("all");
    setSortBy("newest");
  };

  // Apply filters to groups
  const filteredGroups = groups.filter(group => {
    // Search term filter
    if (searchTerm && !group.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !group.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !(group.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))) {
      return false;
    }
    
    // Category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes(group.category)) {
      return false;
    }
    
    // Department filter
    if (selectedDepartments.length > 0 && 
        (!group.department || !selectedDepartments.includes(group.department))) {
      return false;
    }
    
    // Official groups filter
    if (onlyOfficial && !group.isOfficial) {
      return false;
    }
    
    // Visibility filter
    if (visibilityFilter !== "all" && group.visibility !== visibilityFilter) {
      return false;
    }
    
    return true;
  }).sort((a, b) => {
    // Sort based on selected option
    switch (sortBy) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "popular":
        return b.memberCount - a.memberCount;
      case "alphabetical":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-2">
            Campus Groups
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Discover and join groups within your campus community
          </p>
        </div>
        
        {user && (
          <Link 
            to="/groups/create"
            className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            <UserPlus size={18} className="mr-1.5" />
            <span>Create Group</span>
          </Link>
        )}
      </div>
      
      {/* Search and Filter Bar */}
      <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-grow relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              className="pl-10 pr-4 py-2.5 w-full border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Search groups by name, description or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
          
          {/* Filter Toggle Button */}
          <button
            className="flex items-center justify-center px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={18} className="mr-2" />
            <span>Filters</span>
            <ChevronDown 
              size={16} 
              className={`ml-2 transition-transform duration-200 ${showFilters ? 'transform rotate-180' : ''}`} 
            />
          </button>
          
          {/* Sort Dropdown */}
          <div className="relative">
            <select
              className="appearance-none px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "newest" | "popular" | "alphabetical")}
            >
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
              <ChevronDown size={16} />
            </div>
          </div>
        </div>
        
        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Categories Filter */}
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(category => (
                    <button
                      key={category}
                      onClick={() => toggleCategory(category)}
                      className={`px-3 py-1 text-sm rounded-full ${
                        selectedCategories.includes(category)
                          ? "bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-100"
                          : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Departments Filter */}
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Departments</h3>
                <div className="flex flex-wrap gap-2">
                  {DEPARTMENTS.map(department => (
                    <button
                      key={department}
                      onClick={() => toggleDepartment(department)}
                      className={`px-3 py-1 text-sm rounded-full ${
                        selectedDepartments.includes(department)
                          ? "bg-secondary-100 text-secondary-800 dark:bg-secondary-900 dark:text-secondary-100"
                          : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                    >
                      {department}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Additional Filters */}
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Additional Filters</h3>
                
                {/* Official Groups Toggle */}
                <div className="flex items-center mb-3">
                  <input
                    id="official-filter"
                    type="checkbox"
                    checked={onlyOfficial}
                    onChange={() => setOnlyOfficial(!onlyOfficial)}
                    className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="official-filter" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Official groups only
                  </label>
                </div>
                
                {/* Visibility Filter */}
                <div className="flex items-center">
                  <label htmlFor="visibility-filter" className="mr-2 text-sm text-gray-700 dark:text-gray-300">
                    Visibility:
                  </label>
                  <select
                    id="visibility-filter"
                    value={visibilityFilter}
                    onChange={(e) => setVisibilityFilter(e.target.value as GroupVisibility | "all")}
                    className="text-sm py-1 px-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary-500"
                  >
                    <option value="all">All</option>
                    <option value={GroupVisibility.PUBLIC}>Public</option>
                    <option value={GroupVisibility.RESTRICTED}>Restricted</option>
                    <option value={GroupVisibility.PRIVATE}>Private</option>
                  </select>
                </div>
              </div>
            </div>
            
            {/* Clear Filters Button */}
            <div className="mt-4 flex justify-end">
              <button
                className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 focus:outline-none"
                onClick={clearFilters}
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Results */}
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <p className="text-gray-600 dark:text-gray-300">
            {filteredGroups.length} {filteredGroups.length === 1 ? 'group' : 'groups'} found
          </p>
          
          {/* Active Filter Tags */}
          {(selectedCategories.length > 0 || selectedDepartments.length > 0 || 
            onlyOfficial || visibilityFilter !== "all" || searchTerm) && (
            <button
              className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
              onClick={clearFilters}
            >
              Clear all
            </button>
          )}
        </div>
        
        {/* Filter Tags */}
        {(selectedCategories.length > 0 || selectedDepartments.length > 0 || 
          onlyOfficial || visibilityFilter !== "all") && (
          <div className="flex flex-wrap gap-2 mt-2">
            {selectedCategories.map(category => (
              <div key={`cat-${category}`} className="flex items-center bg-primary-50 dark:bg-primary-900/30 text-primary-800 dark:text-primary-100 text-sm rounded-full px-3 py-1">
                <span>{category}</span>
                <button 
                  onClick={() => toggleCategory(category)}
                  className="ml-1.5 text-primary-500 dark:text-primary-300 hover:text-primary-700 dark:hover:text-primary-100"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            
            {selectedDepartments.map(department => (
              <div key={`dep-${department}`} className="flex items-center bg-secondary-50 dark:bg-secondary-900/30 text-secondary-800 dark:text-secondary-100 text-sm rounded-full px-3 py-1">
                <span>{department}</span>
                <button 
                  onClick={() => toggleDepartment(department)}
                  className="ml-1.5 text-secondary-500 dark:text-secondary-300 hover:text-secondary-700 dark:hover:text-secondary-100"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            
            {onlyOfficial && (
              <div className="flex items-center bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 text-sm rounded-full px-3 py-1">
                <span>Official Only</span>
                <button 
                  onClick={() => setOnlyOfficial(false)}
                  className="ml-1.5 text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-100"
                >