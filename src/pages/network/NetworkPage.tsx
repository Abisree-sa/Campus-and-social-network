import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, UserPlus, CheckCircle, XCircle, User, Users, ChevronDown, MessageSquare } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Connection, UserRole } from '@/types/user';

// Mock connections data
const mockConnections: Connection[] = [
  {
    id: '101',
    requesterId: '1',
    receiverId: '2',
    status: 'accepted',
    createdAt: '2025-08-15T00:00:00Z',
    updatedAt: '2025-08-17T00:00:00Z',
    user: {
      id: '2',
      name: 'Dr. Jane Faculty',
      email: 'faculty@university.edu',
      role: 'faculty',
      profilePhoto: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      department: 'Computer Science',
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    }
  },
  {
    id: '102',
    requesterId: '1',
    receiverId: '3',
    status: 'accepted',
    createdAt: '2025-08-20T00:00:00Z',
    updatedAt: '2025-08-22T00:00:00Z',
    user: {
      id: '3',
      name: 'Bob Alumni',
      email: 'alumni@university.edu',
      role: 'alumni',
      profilePhoto: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      department: 'Computer Science',
      graduationYear: 2020,
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    }
  },
  {
    id: '103',
    requesterId: '4',
    receiverId: '1',
    status: 'accepted',
    createdAt: '2025-09-05T00:00:00Z',
    updatedAt: '2025-09-07T00:00:00Z',
    user: {
      id: '4',
      name: 'Alice Admin',
      email: 'admin@university.edu',
      role: 'admin',
      department: 'Administration',
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    }
  },
  {
    id: '104',
    requesterId: '5',
    receiverId: '1',
    status: 'pending',
    createdAt: '2025-10-01T00:00:00Z',
    updatedAt: '2025-10-01T00:00:00Z',
    user: {
      id: '5',
      name: 'Sarah Student',
      email: 'sarah@university.edu',
      role: 'student',
      profilePhoto: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      department: 'Computer Science',
      graduationYear: 2026,
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    }
  },
  {
    id: '105',
    requesterId: '1',
    receiverId: '6',
    status: 'pending',
    createdAt: '2025-10-05T00:00:00Z',
    updatedAt: '2025-10-05T00:00:00Z',
    user: {
      id: '6',
      name: 'Prof. Michael Johnson',
      email: 'michael@university.edu',
      role: 'faculty',
      department: 'Engineering',
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-01-01T00:00:00Z'
    }
  }
];

// People you may know
const peopleYouMayKnow = [
  {
    id: '201',
    name: 'Emily Chen',
    email: 'emily@university.edu',
    role: 'student',
    profilePhoto: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    department: 'Computer Science',
    graduationYear: 2025,
    commonConnections: 2,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z'
  },
  {
    id: '202',
    name: 'Prof. David Wilson',
    email: 'david@university.edu',
    role: 'faculty',
    department: 'Computer Science',
    commonConnections: 1,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z'
  },
  {
    id: '203',
    name: 'Rachel Green',
    email: 'rachel@university.edu',
    role: 'alumni',
    profilePhoto: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    department: 'Business',
    graduationYear: 2021,
    commonConnections: 1,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z'
  }
];

interface NetworkPageProps {}

const NetworkPage: React.FC<NetworkPageProps> = () => {
  const { user } = useAuth();
  const [connections, setConnections] = useState<Connection[]>([]);
  const [pendingRequests, setPendingRequests] = useState<Connection[]>([]);
  const [sentRequests, setSentRequests] = useState<Connection[]>([]);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'connections' | 'requests'>('connections');
  const [roleFilter, setRoleFilter] = useState<UserRole | ''>('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [showRoleFilter, setShowRoleFilter] = useState(false);
  const [showDepartmentFilter, setShowDepartmentFilter] = useState(false);
  
  // Department list
  const departments = [
    'Computer Science',
    'Engineering',
    'Business',
    'Arts & Humanities',
    'Social Sciences',
    'Medicine',
    'Law',
    'Administration'
  ];
  
  useEffect(() => {
    const fetchConnections = async () => {
      setLoading(true);
      setError(null);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      try {
        // In a real app, this would be an API call
        // Separate connections by status
        const accepted = mockConnections.filter(c => c.status === 'accepted');
        const pending = mockConnections.filter(c => c.status === 'pending' && c.requesterId !== '1');
        const sent = mockConnections.filter(c => c.status === 'pending' && c.requesterId === '1');
        
        setConnections(accepted);
        setPendingRequests(pending);
        setSentRequests(sent);
        setSuggestions(peopleYouMayKnow);
      } catch (err: any) {
        setError(err.message || 'Failed to load connections');
      } finally {
        setLoading(false);
      }
    };
    
    fetchConnections();
  }, []);

  const handleAcceptRequest = async (connectionId: string) => {
    // In a real app, this would be an API call
    console.log(`Accepting connection request ${connectionId}`);
    
    // Update UI optimistically
    const updatedPendingRequests = pendingRequests.filter(c => c.id !== connectionId);
    const acceptedRequest = pendingRequests.find(c => c.id === connectionId);
    
    setPendingRequests(updatedPendingRequests);
    
    if (acceptedRequest) {
      const updatedRequest = { 
        ...acceptedRequest, 
        status: 'accepted' as const,
        updatedAt: new Date().toISOString()
      };
      setConnections([...connections, updatedRequest]);
    }
  };

  const handleRejectRequest = async (connectionId: string) => {
    // In a real app, this would be an API call
    console.log(`Rejecting connection request ${connectionId}`);
    
    // Update UI optimistically
    const updatedPendingRequests = pendingRequests.filter(c => c.id !== connectionId);
    setPendingRequests(updatedPendingRequests);
  };

  const handleCancelRequest = async (connectionId: string) => {
    // In a real app, this would be an API call
    console.log(`Cancelling connection request ${connectionId}`);
    
    // Update UI optimistically
    const updatedSentRequests = sentRequests.filter(c => c.id !== connectionId);
    setSentRequests(updatedSentRequests);
  };

  const handleSendRequest = async (userId: string) => {
    // In a real app, this would be an API call
    console.log(`Sending connection request to ${userId}`);
    
    // Update UI optimistically
    const newSentRequest = {
      id: `new-${Date.now()}`,
      requesterId: user?.id || '1',
      receiverId: userId,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      user: suggestions.find(s => s.id === userId)
    };
    
    setSentRequests([...sentRequests, newSentRequest]);
    setSuggestions(suggestions.filter(s => s.id !== userId));
  };

  // Filter connections based on search query and filters
  const filteredConnections = connections.filter(connection => {
    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesQuery = 
        connection.user.name.toLowerCase().includes(query) || 
        connection.user.email.toLowerCase().includes(query) ||
        (connection.user.department && connection.user.department.toLowerCase().includes(query));
      
      if (!matchesQuery) return false;
    }
    
    // Role filter
    if (roleFilter && connection.user.role !== roleFilter) {
      return false;
    }
    
    // Department filter
    if (departmentFilter && (!connection.user.department || connection.user.department !== departmentFilter)) {
      return false;
    }
    
    return true;
  });

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-12 bg-secondary-100 rounded-lg mb-6 w-full"></div>
        <div className="grid grid-cols-1 gap-4">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="h-20 bg-secondary-100 rounded-lg"></div>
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Your Network</h1>
        <p className="text-secondary-600">
          Manage your connections and grow your professional network
        </p>
      </div>
      
      {/* Tabs */}
      <div className="flex border-b border-secondary-200">
        <button
          className={`py-2 px-4 font-medium text-sm -mb-px ${
            activeTab === 'connections'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
          onClick={() => setActiveTab('connections')}
        >
          Connections ({connections.length})
        </button>
        <button
          className={`py-2 px-4 font-medium text-sm -mb-px flex items-center ${
            activeTab === 'requests'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
          onClick={() => setActiveTab('requests')}
        >
          Requests
          {(pendingRequests.length > 0 || sentRequests.length > 0) && (
            <span className={`ml-2 px-1.5 py-0.5 text-xs rounded-full ${
              activeTab === 'requests' ? 'bg-primary-100 text-primary-800' : 'bg-secondary-100 text-secondary-800'
            }`}>
              {pendingRequests.length + sentRequests.length}
            </span>
          )}
        </button>
      </div>
      
      {/* Connections tab */}
      {activeTab === 'connections' && (
        <div>
          {/* Search and filters */}
          <div className="bg-white rounded-lg shadow-card p-4 mb-6">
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
                  placeholder="Search connections by name, email, or department"
                  className="pl-10 pr-4 py-2 w-full border border-secondary-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              
              {/* Filter buttons */}
              <div className="flex flex-wrap gap-2">
                {/* Role filter */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowRoleFilter(!showRoleFilter);
                      setShowDepartmentFilter(false);
                    }}
                    className={`btn ${roleFilter ? 'btn-primary' : 'btn-outline'} inline-flex items-center`}
                  >
                    <User size={16} className="mr-2" />
                    {roleFilter ? `Role: ${roleFilter}` : 'Filter by Role'}
                    <ChevronDown size={16} className="ml-2" />
                  </button>
                  
                  {showRoleFilter && (
                    <div className="absolute z-20 mt-2 w-40 bg-white rounded-md shadow-lg border border-secondary-200">
                      <div className="p-2">
                        <button
                          onClick={() => {
                            setRoleFilter('');
                            setShowRoleFilter(false);
                          }}
                          className="block w-full text-left px-3 py-1.5 text-sm rounded hover:bg-secondary-50 text-secondary-700"
                        >
                          All Roles
                        </button>
                        <button
                          onClick={() => {
                            setRoleFilter('student');
                            setShowRoleFilter(false);
                          }}
                          className={`block w-full text-left px-3 py-1.5 text-sm rounded ${
                            roleFilter === 'student' ? 'bg-primary-50 text-primary-700' : 'hover:bg-secondary-50 text-secondary-700'
                          }`}
                        >
                          Students
                        </button>
                        <button
                          onClick={() => {
                            setRoleFilter('faculty');
                            setShowRoleFilter(false);
                          }}
                          className={`block w-full text-left px-3 py-1.5 text-sm rounded ${
                            roleFilter === 'faculty' ? 'bg-primary-50 text-primary-700' : 'hover:bg-secondary-50 text-secondary-700'
                          }`}
                        >
                          Faculty
                        </button>
                        <button
                          onClick={() => {
                            setRoleFilter('alumni');
                            setShowRoleFilter(false);
                          }}
                          className={`block w-full text-left px-3 py-1.5 text-sm rounded ${
                            roleFilter === 'alumni' ? 'bg-primary-50 text-primary-700' : 'hover:bg-secondary-50 text-secondary-700'
                          }`}
                        >
                          Alumni
                        </button>
                        <button
                          onClick={() => {
                            setRoleFilter('admin');
                            setShowRoleFilter(false);
                          }}
                          className={`block w-full text-left px-3 py-1.5 text-sm rounded ${
                            roleFilter === 'admin' ? 'bg-primary-50 text-primary-700' : 'hover:bg-secondary-50 text-secondary-700'
                          }`}
                        >
                          Administrators
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Department filter */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowDepartmentFilter(!showDepartmentFilter);
                      setShowRoleFilter(false);
                    }}
                    className={`btn ${departmentFilter ? 'btn-primary' : 'btn-outline'} inline-flex items-center`}
                  >
                    <Filter size={16} className="mr-2" />
                    {departmentFilter ? `Department: ${departmentFilter}` : 'Filter by Department'}
                    <ChevronDown size={16} className="ml-2" />
                  </button>
                  
                  {showDepartmentFilter && (
                    <div className="absolute z-20 mt-2 w-64 bg-white rounded-md shadow-lg border border-secondary-200">
                      <div className="p-2 max-h-60 overflow-y-auto">
                        <button
                          onClick={() => {
                            setDepartmentFilter('');
                            setShowDepartmentFilter(false);
                          }}
                          className="block w-full text-left px-3 py-1.5 text-sm rounded hover:bg-secondary-50 text-secondary-700"
                        >
                          All Departments
                        </button>
                        {departments.map(department => (
                          <button
                            key={department}
                            onClick={() => {
                              setDepartmentFilter(department);
                              setShowDepartmentFilter(false);
                            }}
                            className={`block w-full text-left px-3 py-1.5 text-sm rounded ${
                              departmentFilter === department ? 'bg-primary-50 text-primary-700' : 'hover:bg-secondary-50 text-secondary-700'
                            }`}
                          >
                            {department}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Connections list */}
          {filteredConnections.length > 0 ? (
            <div className="space-y-4">
              {filteredConnections.map(connection => (
                <div 
                  key={connection.id}
                  className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow"
                >
                  <div className="flex items-center">
                    <Link to={`/profile/${connection.user.id}`} className="flex items-center flex-1">
                      <div className="w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0">
                        {connection.user.profilePhoto ? (
                          <img 
                            src={connection.user.profilePhoto} 
                            alt={connection.user.name} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                            <span className="text-primary-700 font-bold text-xl">
                              {connection.user.name.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-secondary-900">{connection.user.name}</h3>
                        <p className="text-sm text-secondary-600">
                          <span className="capitalize">{connection.user.role}</span>
                          {connection.user.department && ` • ${connection.user.department}`}
                        </p>
                        {connection.user.graduationYear && (
                          <p className="text-xs text-secondary-500">
                            {connection.user.role === 'student' ? 'Class of ' : 'Graduated '} 
                            {connection.user.graduationYear}
                          </p>
                        )}
                      </div>
                    </Link>
                    
                    <div className="flex items-center space-x-2">
                      <Link 
                        to={`/messages/${connection.user.id}`}
                        className="btn btn-outline p-2"
                      >
                        <MessageSquare size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-8 bg-white rounded-lg shadow-card">
              <div className="flex justify-center mb-3">
                <Users className="h-12 w-12 text-secondary-400" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-1">No connections found</h3>
              <p className="text-secondary-600 mb-4">
                {searchQuery || roleFilter || departmentFilter ? 
                  "No connections match your filters." : 
                  "You haven't connected with anyone yet."}
              </p>
              {(searchQuery || roleFilter || departmentFilter) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setRoleFilter('');
                    setDepartmentFilter('');
                  }}
                  className="btn btn-primary"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          )}
        </div>
      )}
      
      {/* Requests tab */}
      {activeTab === 'requests' && (
        <div className="space-y-8">
          {/* Pending Requests */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Pending Requests ({pendingRequests.length})</h2>
            
            {pendingRequests.length > 0 ? (
              <div className="space-y-4">
                {pendingRequests.map(request => (
                  <div 
                    key={request.id}
                    className="bg-white rounded-lg shadow-card p-4"
                  >
                    <div className="flex items-center">
                      <Link to={`/profile/${request.user.id}`} className="flex items-center flex-1">
                        <div className="w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0">
                          {request.user.profilePhoto ? (
                            <img 
                              src={request.user.profilePhoto} 
                              alt={request.user.name} 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                              <span className="text-primary-700 font-bold text-xl">
                                {request.user.name.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div>
                          <h3 className="font-medium text-secondary-900">{request.user.name}</h3>
                          <p className="text-sm text-secondary-600">
                            <span className="capitalize">{request.user.role}</span>
                            {request.user.department && ` • ${request.user.department}`}
                          </p>
                          <p className="text-xs text-secondary-500">
                            Wants to connect with you
                          </p>
                        </div>
                      </Link>
                      
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handleAcceptRequest(request.id)}
                          className="btn bg-green-500 hover:bg-green-600 text-white px-3 py-1 text-sm"
                        >
                          <CheckCircle size={16} className="mr-1" />
                          Accept
                        </button>
                        <button 
                          onClick={() => handleRejectRequest(request.id)}
                          className="btn bg-red-500 hover:bg-red-600 text-white px-3 py-1 text-sm"
                        >
                          <XCircle size={16} className="mr-1" />
                          Decline
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-6 bg-white rounded-lg shadow-card">
                <p className="text-secondary-600">
                  You don't have any pending requests.
                </p>
              </div>
            )}
          </section>
          
          {/* Sent Requests */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Sent Requests ({sentRequests.length})</h2>
            
            {sentRequests.length > 0 ? (
              <div className="space-y-4">
                {sentRequests.map(request => (
                  <div 
                    key={request.id}
                    className="bg-white rounded-lg shadow-card p-4"
                  >
                    <div className="flex items-center">
                      <Link to={`/profile/${request.user.id}`} className="flex items-center flex-1">
                        <div className="w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0">
                          {request.user.profilePhoto ? (
                            <img 
                              src={request.user.profilePhoto} 
                              alt={request.user.name} 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                              <span className="text-primary-700 font-bold text-xl">
                                {request.user.name.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div>
                          <h3 className="font-medium text-secondary-900">{request.user.name}</h3>
                          <p className="text-sm text-secondary-600">
                            <span className="capitalize">{request.user.role}</span>
                            {request.user.department && ` • ${request.user.department}`}
                          </p>
                          <p className="text-xs text-secondary-500">
                            Request sent • Pending
                          </p>
                        </div>
                      </Link>
                      
                      <button 
                        onClick={() => handleCancelRequest(request.id)}
                        className="btn btn-outline border-red-200 text-red-600 hover:bg-red-50 text-sm"
                      >
                        Cancel Request
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-6 bg-white rounded-lg shadow-card">
                <p className="text-secondary-600">
                  You haven't sent any connection requests.
                </p>
              </div>
            )}
          </section>
        </div>
      )}
      
      {/* People you may know */}
      <section className="pt-6 border-t border-secondary-200">
        <h2 className="text-xl font-semibold mb-4">People You May Know</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {suggestions.map(person => (
            <div 
              key={person.id}
              className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow"
            >
              <div className="flex items-center">
                <Link to={`/profile/${person.id}`} className="flex items-center flex-1">
                  <div className="w-10 h-10 rounded-full overflow-hidden mr-3 flex-shrink-0">
                    {person.profilePhoto ? (
                      <img 
                        src={person.profilePhoto} 
                        alt={person.name} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                        <span className="text-primary-700 font-medium">
                          {person.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-secondary-900">{person.name}</h3>
                    <p className="text-sm text-secondary-600">
                      <span className="capitalize">{person.role}</span>
                      {person.department && ` • ${person.department}`}
                    </p>
                    {person.commonConnections > 0 && (
                      <p className="text-xs text-secondary-500">
                        {person.commonConnections} mutual connection{person.commonConnections !== 1 ? 's' : ''}
                      </p>
                    )}
                  </div>
                </Link>
                
                <button 
                  onClick={() => handleSendRequest(person.id)}
                  className="btn btn-outline text-primary-600 border-primary-200 hover:bg-primary-50 p-2"
                >
                  <UserPlus size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default React.memo(NetworkPage);