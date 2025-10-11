import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Calendar, MapPin, User, ChevronDown, X } from 'lucide-react';
import { Event, EventCategory } from '@/types/event';

// Mock events data
const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Industry Career Fair',
    description: 'Connect with top tech companies for internships and full-time opportunities.',
    date: '2025-10-25',
    startTime: '13:00',
    endTime: '16:00',
    location: {
      type: 'physical',
      details: 'Student Union, Grand Ballroom'
    },
    category: 'career_fair',
    hostId: '4',
    host: {
      id: '4',
      name: 'Career Services',
      email: 'careers@university.edu',
      role: 'admin',
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    },
    department: 'Career Services',
    capacity: 500,
    coverImage: 'https://images.pexels.com/photos/1181435/pexels-photo-1181435.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    attendees: {
      count: 210
    },
    rsvpDeadline: '2025-10-24T23:59:59Z',
    createdAt: '2025-09-15T00:00:00Z',
    updatedAt: '2025-09-15T00:00:00Z'
  },
  {
    id: '2',
    title: 'AI Research Symposium',
    description: 'Presentations on the latest research in artificial intelligence and machine learning.',
    date: '2025-10-28',
    startTime: '10:00',
    endTime: '17:00',
    location: {
      type: 'hybrid',
      details: 'Computer Science Building, Room 105',
      link: 'https://university.zoom.us/j/123456789'
    },
    category: 'academic',
    hostId: '2',
    host: {
      id: '2',
      name: 'Dr. Jane Faculty',
      email: 'faculty@university.edu',
      role: 'faculty',
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    },
    department: 'Computer Science',
    capacity: 120,
    coverImage: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    attendees: {
      count: 85
    },
    createdAt: '2025-09-20T00:00:00Z',
    updatedAt: '2025-09-20T00:00:00Z'
  },
  {
    id: '3',
    title: 'Alumni Networking Mixer',
    description: 'Casual networking event with successful alumni from various industries.',
    date: '2025-11-05',
    startTime: '18:00',
    endTime: '20:00',
    location: {
      type: 'physical',
      details: 'University Club, Main Hall'
    },
    category: 'networking',
    hostId: '3',
    host: {
      id: '3',
      name: 'Alumni Association',
      email: 'alumni@university.edu',
      role: 'alumni',
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    },
    department: 'Alumni Relations',
    coverImage: 'https://images.pexels.com/photos/7014337/pexels-photo-7014337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    attendees: {
      count: 45
    },
    createdAt: '2025-09-25T00:00:00Z',
    updatedAt: '2025-09-25T00:00:00Z'
  },
  {
    id: '4',
    title: 'Entrepreneurship Workshop',
    description: 'Learn how to develop your business idea and create a startup from scratch.',
    date: '2025-11-12',
    startTime: '14:00',
    endTime: '17:00',
    location: {
      type: 'physical',
      details: 'Business School, Room 201'
    },
    category: 'workshop',
    hostId: '5',
    host: {
      id: '5',
      name: 'Entrepreneurship Club',
      email: 'entrepreneurship@university.edu',
      role: 'faculty',
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    },
    department: 'Business',
    capacity: 80,
    coverImage: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    attendees: {
      count: 35
    },
    createdAt: '2025-10-01T00:00:00Z',
    updatedAt: '2025-10-01T00:00:00Z'
  },
  {
    id: '5',
    title: 'Cultural Festival',
    description: 'Celebrate diversity with food, performances, and activities from around the world.',
    date: '2025-11-15',
    startTime: '12:00',
    endTime: '20:00',
    location: {
      type: 'physical',
      details: 'Campus Quad'
    },
    category: 'cultural',
    hostId: '6',
    host: {
      id: '6',
      name: 'International Student Association',
      email: 'isa@university.edu',
      role: 'student',
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    },
    department: 'Student Affairs',
    coverImage: 'https://images.pexels.com/photos/433452/pexels-photo-433452.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    attendees: {
      count: 350
    },
    createdAt: '2025-10-05T00:00:00Z',
    updatedAt: '2025-10-05T00:00:00Z'
  }
];

// Categories with nice labels
const categories: { value: EventCategory; label: string }[] = [
  { value: 'career_fair', label: 'Career Fair' },
  { value: 'workshop', label: 'Workshop' },
  { value: 'lecture', label: 'Lecture' },
  { value: 'cultural', label: 'Cultural Event' },
  { value: 'networking', label: 'Networking' },
  { value: 'sports', label: 'Sports' },
  { value: 'academic', label: 'Academic' },
  { value: 'other', label: 'Other' }
];

// Department list
const departments = [
  'Computer Science',
  'Engineering',
  'Business',
  'Arts & Humanities',
  'Social Sciences',
  'Medicine',
  'Law',
  'Career Services',
  'Student Affairs',
  'Alumni Relations'
];

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
};

const formatTime = (timeString: string) => {
  const [hours, minutes] = timeString.split(':');
  const hourNum = parseInt(hours, 10);
  const period = hourNum >= 12 ? 'PM' : 'AM';
  const hour12 = hourNum % 12 || 12;
  return `${hour12}:${minutes} ${period}`;
};

const EventsPage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<EventCategory[]>([]);
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [dateFilter, setDateFilter] = useState<'upcoming' | 'this-week' | 'this-month' | 'all'>('upcoming');
  
  // Filter dropdowns
  const [showCategoryFilter, setShowCategoryFilter] = useState(false);
  const [showDepartmentFilter, setShowDepartmentFilter] = useState(false);
  const [showDateFilter, setShowDateFilter] = useState(false);
  
  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      setError(null);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      try {
        // In a real app, this would be an API call with filters
        setEvents(mockEvents);
      } catch (err: any) {
        setError(err.message || 'Failed to load events');
      } finally {
        setLoading(false);
      }
    };
    
    fetchEvents();
  }, []);

  // Apply filters to events
  const filteredEvents = events.filter(event => {
    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesQuery = 
        event.title.toLowerCase().includes(query) || 
        event.description.toLowerCase().includes(query) ||
        event.host.name.toLowerCase().includes(query) ||
        (event.department && event.department.toLowerCase().includes(query));
      
      if (!matchesQuery) return false;
    }
    
    // Category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes(event.category)) {
      return false;
    }
    
    // Department filter
    if (selectedDepartments.length > 0 && (!event.department || !selectedDepartments.includes(event.department))) {
      return false;
    }
    
    // Date filter
    const eventDate = new Date(event.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (dateFilter === 'upcoming') {
      return eventDate >= today;
    }
    
    if (dateFilter === 'this-week') {
      const endOfWeek = new Date(today);
      endOfWeek.setDate(today.getDate() + 7);
      return eventDate >= today && eventDate <= endOfWeek;
    }
    
    if (dateFilter === 'this-month') {
      const endOfMonth = new Date(today);
      endOfMonth.setMonth(today.getMonth() + 1);
      return eventDate >= today && eventDate <= endOfMonth;
    }
    
    return true; // 'all' case
  });

  const toggleCategoryFilter = (category: EventCategory) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const toggleDepartmentFilter = (department: string) => {
    if (selectedDepartments.includes(department)) {
      setSelectedDepartments(selectedDepartments.filter(d => d !== department));
    } else {
      setSelectedDepartments([...selectedDepartments, department]);
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedDepartments([]);
    setDateFilter('upcoming');
  };

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-12 bg-secondary-100 rounded-lg mb-6 w-full"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="h-64 bg-secondary-100 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md">
        {error}
      </div>
    );
  }

  const hasActiveFilters = selectedCategories.length > 0 || selectedDepartments.length > 0 || dateFilter !== 'upcoming' || searchQuery;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Campus Events</h1>
        <p className="text-secondary-600">
          Discover events, workshops, and networking opportunities on campus
        </p>
      </div>
      
      {/* Search and filters */}
      <div className="bg-white rounded-lg shadow-card p-4 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search input */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-secondary-400" />
            </div>
            <input
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search events, hosts, or keywords"
              className="pl-10 pr-4 py-2 w-full border border-secondary-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          {/* Filter buttons */}
          <div className="flex flex-wrap gap-2">
            {/* Categories filter */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowCategoryFilter(!showCategoryFilter);
                  setShowDepartmentFilter(false);
                  setShowDateFilter(false);
                }}
                className={`btn ${selectedCategories.length > 0 ? 'btn-primary' : 'btn-outline'} inline-flex items-center`}
              >
                <Filter size={16} className="mr-2" />
                Categories
                {selectedCategories.length > 0 && (
                  <span className="ml-1 bg-white bg-opacity-20 text-white text-xs rounded-full w-5 h-5 inline-flex items-center justify-center">
                    {selectedCategories.length}
                  </span>
                )}
                <ChevronDown size={16} className="ml-2" />
              </button>
              
              {showCategoryFilter && (
                <div className="absolute z-20 mt-2 w-64 bg-white rounded-md shadow-lg border border-secondary-200">
                  <div className="p-3 border-b border-secondary-200 flex justify-between items-center">
                    <span className="font-medium">Filter by category</span>
                    {selectedCategories.length > 0 && (
                      <button
                        onClick={() => setSelectedCategories([])}
                        className="text-xs text-primary-600 hover:text-primary-800"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="p-3">
                    {categories.map(category => (
                      <div key={category.value} className="flex items-center mb-2 last:mb-0">
                        <input
                          id={`category-${category.value}`}
                          type="checkbox"
                          checked={selectedCategories.includes(category.value)}
                          onChange={() => toggleCategoryFilter(category.value)}
                          className="h-4 w-4 text-primary-600 rounded border-secondary-300 focus:ring-primary-500"
                        />
                        <label
                          htmlFor={`category-${category.value}`}
                          className="ml-2 text-sm text-secondary-700"
                        >
                          {category.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Departments filter */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowDepartmentFilter(!showDepartmentFilter);
                  setShowCategoryFilter(false);
                  setShowDateFilter(false);
                }}
                className={`btn ${selectedDepartments.length > 0 ? 'btn-primary' : 'btn-outline'} inline-flex items-center`}
              >
                <User size={16} className="mr-2" />
                Departments
                {selectedDepartments.length > 0 && (
                  <span className="ml-1 bg-white bg-opacity-20 text-white text-xs rounded-full w-5 h-5 inline-flex items-center justify-center">
                    {selectedDepartments.length}
                  </span>
                )}
                <ChevronDown size={16} className="ml-2" />
              </button>
              
              {showDepartmentFilter && (
                <div className="absolute z-20 mt-2 w-64 bg-white rounded-md shadow-lg border border-secondary-200">
                  <div className="p-3 border-b border-secondary-200 flex justify-between items-center">
                    <span className="font-medium">Filter by department</span>
                    {selectedDepartments.length > 0 && (
                      <button
                        onClick={() => setSelectedDepartments([])}
                        className="text-xs text-primary-600 hover:text-primary-800"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="p-3 max-h-60 overflow-y-auto">
                    {departments.map(department => (
                      <div key={department} className="flex items-center mb-2 last:mb-0">
                        <input
                          id={`department-${department}`}
                          type="checkbox"
                          checked={selectedDepartments.includes(department)}
                          onChange={() => toggleDepartmentFilter(department)}
                          className="h-4 w-4 text-primary-600 rounded border-secondary-300 focus:ring-primary-500"
                        />
                        <label
                          htmlFor={`department-${department}`}
                          className="ml-2 text-sm text-secondary-700"
                        >
                          {department}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Date filter */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowDateFilter(!showDateFilter);
                  setShowCategoryFilter(false);
                  setShowDepartmentFilter(false);
                }}
                className="btn btn-outline inline-flex items-center"
              >
                <Calendar size={16} className="mr-2" />
                {dateFilter === 'upcoming' ? 'Upcoming' : 
                 dateFilter === 'this-week' ? 'This Week' : 
                 dateFilter === 'this-month' ? 'This Month' : 'All Dates'}
                <ChevronDown size={16} className="ml-2" />
              </button>
              
              {showDateFilter && (
                <div className="absolute z-20 mt-2 w-40 bg-white rounded-md shadow-lg border border-secondary-200">
                  <div className="p-3">
                    <button
                      onClick={() => {
                        setDateFilter('upcoming');
                        setShowDateFilter(false);
                      }}
                      className={`block w-full text-left px-2 py-1.5 text-sm rounded ${dateFilter === 'upcoming' ? 'bg-primary-50 text-primary-700' : 'text-secondary-700 hover:bg-secondary-50'}`}
                    >
                      Upcoming
                    </button>
                    <button
                      onClick={() => {
                        setDateFilter('this-week');
                        setShowDateFilter(false);
                      }}
                      className={`block w-full text-left px-2 py-1.5 text-sm rounded ${dateFilter === 'this-week' ? 'bg-primary-50 text-primary-700' : 'text-secondary-700 hover:bg-secondary-50'}`}
                    >
                      This Week
                    </button>
                    <button
                      onClick={() => {
                        setDateFilter('this-month');
                        setShowDateFilter(false);
                      }}
                      className={`block w-full text-left px-2 py-1.5 text-sm rounded ${dateFilter === 'this-month' ? 'bg-primary-50 text-primary-700' : 'text-secondary-700 hover:bg-secondary-50'}`}
                    >
                      This Month
                    </button>
                    <button
                      onClick={() => {
                        setDateFilter('all');
                        setShowDateFilter(false);
                      }}
                      className={`block w-full text-left px-2 py-1.5 text-sm rounded ${dateFilter === 'all' ? 'bg-primary-50 text-primary-700' : 'text-secondary-700 hover:bg-secondary-50'}`}
                    >
                      All Dates
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Clear filters button */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="btn btn-outline inline-flex items-center text-secondary-700"
              >
                <X size={16} className="mr-1" />
                Clear Filters
              </button>
            )}
          </div>
        </div>
        
        {/* Active filters */}
        {hasActiveFilters && (
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedCategories.map(category => (
              <div 
                key={category}
                className="bg-primary-50 text-primary-700 text-sm px-2 py-1 rounded-md flex items-center"
              >
                <span>
                  {categories.find(c => c.value === category)?.label || category}
                </span>
                <button
                  onClick={() => toggleCategoryFilter(category)}
                  className="ml-1 text-primary-500 hover:text-primary-700"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            
            {selectedDepartments.map(department => (
              <div 
                key={department}
                className="bg-secondary-50 text-secondary-700 text-sm px-2 py-1 rounded-md flex items-center"
              >
                <span>{department}</span>
                <button
                  onClick={() => toggleDepartmentFilter(department)}
                  className="ml-1 text-secondary-500 hover:text-secondary-700"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            
            {searchQuery && (
              <div className="bg-secondary-50 text-secondary-700 text-sm px-2 py-1 rounded-md flex items-center">
                <span>"{searchQuery}"</span>
                <button
                  onClick={() => setSearchQuery('')}
                  className="ml-1 text-secondary-500 hover:text-secondary-700"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Events grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map(event => (
            <Link
              key={event.id}
              to={`/events/${event.id}`}
              className="bg-white rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                {event.coverImage ? (
                  <img
                    src={event.coverImage}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                    <Calendar className="h-12 w-12 text-primary-400" />
                  </div>
                )}
                <div className="absolute top-0 left-0 bg-primary-600 text-white px-3 py-1 text-sm font-medium capitalize">
                  {event.category.replace('_', ' ')}
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center text-sm text-secondary-600 mb-2">
                  <Calendar size={16} className="mr-2" />
                  <span>{formatDate(event.date)} • {formatTime(event.startTime)} - {formatTime(event.endTime)}</span>
                </div>
                
                <h2 className="font-bold text-lg mb-1">{event.title}</h2>
                
                <div className="flex items-start text-sm text-secondary-600 mb-3">
                  <MapPin size={16} className="mr-2 flex-shrink-0 mt-0.5" />
                  <span>
                    {event.location.type === 'virtual' ? 'Virtual Event' : event.location.details}
                    {event.location.type === 'hybrid' && ' (Hybrid)'}
                  </span>
                </div>
                
                <p className="text-secondary-700 text-sm line-clamp-2 mb-4">
                  {event.description}
                </p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="text-secondary-600 flex items-center">
                    <User size={16} className="mr-1" />
                    <span>Hosted by {event.host.name}</span>
                  </div>
                  
                  <div className="text-primary-700 font-medium">
                    {event.attendees.count} attending
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center p-8 bg-white rounded-lg shadow-card">
          <div className="flex justify-center mb-3">
            <Calendar className="h-12 w-12 text-secondary-400" />
          </div>
          <h3 className="text-lg font-semibold text-secondary-900 mb-1">No events found</h3>
          <p className="text-secondary-600 mb-4">
            No events match your current filters. Try changing your search criteria.
          </p>
          <button
            onClick={clearFilters}
            className="btn btn-primary"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default React.memo(EventsPage);