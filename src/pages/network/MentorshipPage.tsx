import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle, XCircle, MessageSquare, Search, Filter, ChevronDown } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import type { User, MentorshipRequest } from '@/types/user';

const MentorshipPage: React.FC = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [mentors, setMentors] = useState<User[]>([]);
  const [mentorRequests, setMentorRequests] = useState<MentorshipRequest[]>([
    {
      id: '1',
      studentId: '1',
      mentorId: '2',
      message: "I'm interested in getting advice about pursuing a career in AI research. I'd love to learn more about your experience in the field.",
      status: 'pending',
      department: 'Computer Science',
      skills: ['Machine Learning', 'Python', 'Research'],
      createdAt: new Date().toISOString(),
      student: {
        id: '1',
        name: 'Alice Johnson',
        email: 'alice@university.edu',
        profilePicture: 'https://i.pravatar.cc/150?img=1',
        role: 'student',
        department: 'Computer Science',
        graduationYear: 2025,
      },
      mentor: {
        id: '2',
        name: 'Dr. Robert Chen',
        email: 'robert@university.edu',
        profilePicture: 'https://i.pravatar.cc/150?img=2',
        role: 'faculty',
        department: 'Computer Science',
        bio: 'AI researcher with 15 years of experience. Currently working on natural language processing and machine learning algorithms.',
      }
    },
    {
      id: '2',
      studentId: '1',
      mentorId: '3',
      message: "I'd appreciate guidance on internship opportunities in finance. Your background at Goldman Sachs is impressive.",
      status: 'accepted',
      department: 'Finance',
      skills: ['Investment Banking', 'Financial Analysis'],
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      student: {
        id: '1',
        name: 'Alice Johnson',
        email: 'alice@university.edu',
        profilePicture: 'https://i.pravatar.cc/150?img=1',
        role: 'student',
        department: 'Computer Science',
        graduationYear: 2025,
      },
      mentor: {
        id: '3',
        name: 'Sarah Williams',
        email: 'sarah@alumni.edu',
        profilePicture: 'https://i.pravatar.cc/150?img=3',
        role: 'alumni',
        department: 'Finance',
        graduationYear: 2015,
        company: 'Goldman Sachs',
        position: 'Vice President'
      }
    },
    {
      id: '3',
      studentId: '4',
      mentorId: '1',
      message: "Would you be willing to offer advice on graduate school applications? I'm particularly interested in your research experience.",
      status: 'rejected',
      department: 'Computer Science',
      skills: ['Graduate Applications', 'Research'],
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      student: {
        id: '4',
        name: 'Michael Brown',
        email: 'michael@university.edu',
        profilePicture: 'https://i.pravatar.cc/150?img=4',
        role: 'student',
        department: 'Computer Science',
        graduationYear: 2024,
      },
      mentor: {
        id: '1',
        name: 'Alice Johnson',
        email: 'alice@university.edu',
        profilePicture: 'https://i.pravatar.cc/150?img=1',
        role: 'student',
        department: 'Computer Science',
        graduationYear: 2025,
      }
    }
  ]);
  const [sentRequests, setSentRequests] = useState<MentorshipRequest[]>([]);
  const [receivedRequests, setReceivedRequests] = useState<MentorshipRequest[]>([]);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState<User | null>(null);
  const [requestMessage, setRequestMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string | null>(null);
  const [departmentMenuOpen, setDepartmentMenuOpen] = useState(false);
  const [skillsFilter, setSkillsFilter] = useState<string[]>([]);
  const [skillsMenuOpen, setSkillsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'find' | 'sent' | 'received'>('find');

  const availableSkills = [
    'Machine Learning', 'Data Science', 'Web Development', 'Mobile Development',
    'UI/UX Design', 'Cloud Computing', 'Database Management', 'Cybersecurity',
    'Project Management', 'Artificial Intelligence', 'Blockchain',
    'Financial Analysis', 'Marketing', 'Leadership', 'Public Speaking',
    'Research', 'Technical Writing', 'Networking', 'Interview Preparation',
    'Graduate Applications', 'Career Planning', 'Industry Connections'
  ];
  
  const departments = [
    'Computer Science', 'Engineering', 'Business', 'Finance', 'Marketing',
    'Psychology', 'Biology', 'Chemistry', 'Physics', 'Mathematics',
    'English', 'History', 'Political Science', 'Sociology', 'Art',
    'Music', 'Communications', 'Education', 'Medicine', 'Law'
  ];

  useEffect(() => {
    // In a real application, we would fetch mentorship data from an API
    fetchMentorshipData();
  }, []);

  const fetchMentorshipData = async () => {
    try {
      setIsLoading(true);
      
      // Simulating API call with timeout
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data for mentors
      const mockMentors: User[] = [
        {
          id: '2',
          name: 'Dr. Robert Chen',
          email: 'robert@university.edu',
          profilePicture: 'https://i.pravatar.cc/150?img=2',
          role: 'faculty',
          department: 'Computer Science',
          bio: 'AI researcher with 15 years of experience. Currently working on natural language processing and machine learning algorithms.',
          skills: ['Machine Learning', 'Artificial Intelligence', 'Research', 'Python']
        },
        {
          id: '3',
          name: 'Sarah Williams',
          email: 'sarah@alumni.edu',
          profilePicture: 'https://i.pravatar.cc/150?img=3',
          role: 'alumni',
          department: 'Finance',
          graduationYear: 2015,
          company: 'Goldman Sachs',
          position: 'Vice President',
          bio: 'Former student with 8 years of experience in investment banking. Passionate about mentoring students interested in finance careers.',
          skills: ['Financial Analysis', 'Investment Banking', 'Leadership', 'Interview Preparation']
        },
        {
          id: '5',
          name: 'Prof. Jessica Lee',
          email: 'jessica@university.edu',
          profilePicture: 'https://i.pravatar.cc/150?img=5',
          role: 'faculty',
          department: 'Marketing',
          bio: 'Marketing professor with expertise in digital marketing strategies. Previously worked at major advertising agencies in New York.',
          skills: ['Digital Marketing', 'Brand Strategy', 'Social Media', 'Market Research']
        },
        {
          id: '6',
          name: 'David Thompson',
          email: 'david@alumni.edu',
          profilePicture: 'https://i.pravatar.cc/150?img=6',
          role: 'alumni',
          department: 'Engineering',
          graduationYear: 2018,
          company: 'Tesla',
          position: 'Senior Engineer',
          bio: 'Mechanical engineer working on electric vehicle battery systems. Interested in helping students break into the automotive industry.',
          skills: ['Mechanical Engineering', 'Battery Technology', 'CAD Design', 'Project Management']
        },
        {
          id: '7',
          name: 'Dr. Maria Rodriguez',
          email: 'maria@university.edu',
          profilePicture: 'https://i.pravatar.cc/150?img=7',
          role: 'faculty',
          department: 'Biology',
          bio: 'Researcher in molecular biology with focus on gene editing technologies. Published in Nature and Science journals.',
          skills: ['Molecular Biology', 'CRISPR', 'Laboratory Techniques', 'Research Design']
        },
        {
          id: '8',
          name: 'James Wilson',
          email: 'james@alumni.edu',
          profilePicture: 'https://i.pravatar.cc/150?img=8',
          role: 'alumni',
          department: 'Computer Science',
          graduationYear: 2019,
          company: 'Google',
          position: 'Software Engineer',
          bio: 'Working on cloud infrastructure at Google. Graduated with honors and passionate about helping CS students prepare for tech interviews.',
          skills: ['Cloud Computing', 'Algorithms', 'System Design', 'Interview Preparation']
        }
      ];

      // Filter sent and received requests
      const sent = mentorRequests.filter(request => request.studentId === user?.id);
      const received = mentorRequests.filter(request => request.mentorId === user?.id);

      setMentors(mockMentors);
      setSentRequests(sent);
      setReceivedRequests(received);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching mentorship data:', error);
      setIsLoading(false);
    }
  };

  const handleAcceptRequest = async (requestId: string) => {
    try {
      // In a real application, we would make an API call to accept the request
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Update the local state
      setReceivedRequests(prev => 
        prev.map(request => 
          request.id === requestId 
            ? { ...request, status: 'accepted' } 
            : request
        )
      );
    } catch (error) {
      console.error('Error accepting mentorship request:', error);
    }
  };

  const handleRejectRequest = async (requestId: string) => {
    try {
      // In a real application, we would make an API call to reject the request
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Update the local state
      setReceivedRequests(prev => 
        prev.map(request => 
          request.id === requestId 
            ? { ...request, status: 'rejected' } 
            : request
        )
      );
    } catch (error) {
      console.error('Error rejecting mentorship request:', error);
    }
  };

  const handleCancelRequest = async (requestId: string) => {
    try {
      // In a real application, we would make an API call to cancel the request
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Update the local state
      setSentRequests(prev => prev.filter(request => request.id !== requestId));
    } catch (error) {
      console.error('Error cancelling mentorship request:', error);
    }
  };

  const handleOpenRequestModal = (mentor: User) => {
    setSelectedMentor(mentor);
    setRequestModalOpen(true);
  };

  const handleSubmitMentorshipRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedMentor || !requestMessage.trim()) return;
    
    try {
      // In a real application, we would make an API call to submit the request
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Create new request
      const newRequest: MentorshipRequest = {
        id: `new-${Date.now()}`,
        studentId: user?.id || '',
        mentorId: selectedMentor.id,
        message: requestMessage,
        status: 'pending',
        department: selectedMentor.department || '',
        skills: skillsFilter,
        createdAt: new Date().toISOString(),
        student: user as User,
        mentor: selectedMentor
      };
      
      // Update local state
      setSentRequests(prev => [newRequest, ...prev]);
      
      // Close modal and reset form
      setRequestModalOpen(false);
      setRequestMessage('');
      setSelectedMentor(null);
    } catch (error) {
      console.error('Error submitting mentorship request:', error);
    }
  };

  const toggleSkill = (skill: string) => {
    setSkillsFilter(prev => 
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const filteredMentors = mentors.filter(mentor => {
    // Filter by search query
    const nameMatch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase());
    const departmentMatch = !departmentFilter || mentor.department === departmentFilter;
    const skillsMatch = skillsFilter.length === 0 || 
      (mentor.skills && skillsFilter.some(skill => mentor.skills!.includes(skill)));
    
    return nameMatch && departmentMatch && skillsMatch;
  });

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-display font-bold text-gray-900 mb-6">Mentorship</h1>
      
      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button 
          onClick={() => setActiveTab('find')}
          className={`py-3 px-6 font-medium text-sm ${activeTab === 'find' 
            ? 'text-primary-600 border-b-2 border-primary-500' 
            : 'text-gray-500 hover:text-gray-700'}`}
        >
          Find a Mentor
        </button>
        <button 
          onClick={() => setActiveTab('sent')}
          className={`py-3 px-6 font-medium text-sm ${activeTab === 'sent' 
            ? 'text-primary-600 border-b-2 border-primary-500' 
            : 'text-gray-500 hover:text-gray-700'}`}
        >
          Sent Requests {sentRequests.length > 0 && <span className="ml-1 bg-primary-100 text-primary-800 text-xs px-2 py-0.5 rounded-full">{sentRequests.length}</span>}
        </button>
        {(user?.role === 'faculty' || user?.role === 'alumni') && (
          <button 
            onClick={() => setActiveTab('received')}
            className={`py-3 px-6 font-medium text-sm ${activeTab === 'received' 
              ? 'text-primary-600 border-b-2 border-primary-500' 
              : 'text-gray-500 hover:text-gray-700'}`}
          >
            Received Requests {receivedRequests.length > 0 && <span className="ml-1 bg-primary-100 text-primary-800 text-xs px-2 py-0.5 rounded-full">{receivedRequests.length}</span>}
          </button>
        )}
      </div>
      
      {/* Find Mentors Tab */}
      {activeTab === 'find' && (
        <>
          {/* Search and Filters */}
          <div className="mb-6 flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search by name"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <button
                className="flex items-center justify-between w-64 px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                onClick={() => setDepartmentMenuOpen(!departmentMenuOpen)}
              >
                <span>{departmentFilter || 'All Departments'}</span>
                <ChevronDown size={18} className="ml-2 text-gray-500" />
              </button>
              
              {departmentMenuOpen && (
                <div className="absolute z-10 mt-1 w-64 bg-white rounded-md shadow-lg border border-gray-200">
                  <div className="py-1 max-h-60 overflow-auto">
                    <button 
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                      onClick={() => {
                        setDepartmentFilter(null);
                        setDepartmentMenuOpen(false);
                      }}
                    >
                      All Departments
                    </button>
                    {departments.map(department => (
                      <button 
                        key={department}
                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                        onClick={() => {
                          setDepartmentFilter(department);
                          setDepartmentMenuOpen(false);
                        }}
                      >
                        {department}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="relative">
              <button
                className="flex items-center justify-between w-64 px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                onClick={() => setSkillsMenuOpen(!skillsMenuOpen)}
              >
                <span>
                  {skillsFilter.length === 0 
                    ? 'Skills' 
                    : `${skillsFilter.length} skill${skillsFilter.length > 1 ? 's' : ''} selected`}
                </span>
                <ChevronDown size={18} className="ml-2 text-gray-500" />
              </button>
              
              {skillsMenuOpen && (
                <div className="absolute z-10 mt-1 w-64 bg-white rounded-md shadow-lg border border-gray-200">
                  <div className="py-1 max-h-60 overflow-auto">
                    {availableSkills.map(skill => (
                      <div 
                        key={skill}
                        className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => toggleSkill(skill)}
                      >
                        <input
                          type="checkbox"
                          checked={skillsFilter.includes(skill)}
                          onChange={() => {}}
                          className="mr-2"
                        />
                        <span className="text-gray-700">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Mentors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.length > 0 ? (
              filteredMentors.map(mentor => (
                <div key={mentor.id} className="bg-white rounded-card shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start space-x-4">
                      <img 
                        src={mentor.profilePicture || 'https://i.pravatar.cc/150'} 
                        alt={mentor.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900">{mentor.name}</h3>
                        <p className="text-sm text-gray-500">{mentor.role === 'faculty' ? 'Faculty' : 'Alumni'} • {mentor.department}</p>
                        {mentor.role === 'alumni' && (
                          <p className="text-sm text-gray-700 mt-1">
                            {mentor.position} at {mentor.company}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <p className="mt-4 text-sm text-gray-600 line-clamp-3">
                      {mentor.bio}
                    </p>
                    
                    <div className="mt-4">
                      <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {mentor.skills?.slice(0, 3).map(skill => (
                          <span 
                            key={skill} 
                            className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                        {mentor.skills && mentor.skills.length > 3 && (
                          <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-md">
                            +{mentor.skills.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-6 flex items-center justify-between">
                      <Link 
                        to={`/profile/${mentor.id}`}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        View Profile
                      </Link>
                      <button
                        onClick={() => handleOpenRequestModal(mentor)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      >
                        <BookOpen size={16} className="mr-2" />
                        Request Mentorship
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center">
                <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <BookOpen className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">No mentors found</h3>
                <p className="text-gray-500">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </>
      )}
      
      {/* Sent Requests Tab */}
      {activeTab === 'sent' && (
        <div className="space-y-6">
          {sentRequests.length > 0 ? (
            sentRequests.map(request => (
              <div key={request.id} className="bg-white rounded-card shadow-sm border border-gray-100 p-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <img 
                      src={request.mentor.profilePicture || 'https://i.pravatar.cc/150'} 
                      alt={request.mentor.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium text-gray-900">{request.mentor.name}</h3>
                      <div>
                        {request.status === 'pending' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            Pending
                          </span>
                        )}
                        {request.status === 'accepted' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Accepted
                          </span>
                        )}
                        {request.status === 'rejected' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Declined
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">{request.mentor.role === 'faculty' ? 'Faculty' : 'Alumni'} • {request.mentor.department}</p>
                    <div className="mt-4">
                      <p className="text-sm text-gray-600">{request.message}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-xs text-gray-500">
                        Sent {new Date(request.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex space-x-3">
                        {request.status === 'accepted' && (
                          <button 
                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                          >
                            <MessageSquare size={14} className="mr-1" />
                            Message
                          </button>
                        )}
                        {request.status === 'pending' && (
                          <button 
                            onClick={() => handleCancelRequest(request.id)}
                            className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                          >
                            Cancel Request
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-16 text-center">
              <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <BookOpen className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">No mentorship requests sent</h3>
              <p className="text-gray-500 mb-6">You haven't sent any mentorship requests yet.</p>
              <button
                onClick={() => setActiveTab('find')}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Find a Mentor
              </button>
            </div>
          )}
        </div>
      )}
      
      {/* Received Requests Tab */}
      {activeTab === 'received' && (
        <div className="space-y-6">
          {receivedRequests.length > 0 ? (
            receivedRequests.map(request => (
              <div key={request.id} className="bg-white rounded-card shadow-sm border border-gray-100 p-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <img 
                      src={request.student.profilePicture || 'https://i.pravatar.cc/150'} 
                      alt={request.student.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium text-gray-900">{request.student.name}</h3>
                      <div>
                        {request.status === 'pending' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            Pending
                          </span>
                        )}
                        {request.status === 'accepted' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Accepted
                          </span>
                        )}
                        {request.status === 'rejected' && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Declined
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">Student • {request.student.department} • Class of {request.student.graduationYear}</p>
                    <div className="mt-4">
                      <p className="text-sm text-gray-600">{request.message}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-xs text-gray-500">
                        Received {new Date(request.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex space-x-3">
                        {request.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => handleRejectRequest(request.id)}
                              className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                            >
                              <XCircle size={14} className="mr-1 text-red-500" />
                              Decline
                            </button>
                            <button 
                              onClick={() => handleAcceptRequest(request.id)}
                              className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                            >
                              <CheckCircle size={14} className="mr-1" />
                              Accept
                            </button>
                          </>
                        )}
                        {request.status === 'accepted' && (
                          <button 
                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                          >
                            <MessageSquare size={14} className="mr-1" />
                            Message
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-16 text-center">
              <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <BookOpen className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">No mentorship requests received</h3>
              <p className="text-gray-500">You haven't received any mentorship requests yet.</p>
            </div>
          )}
        </div>
      )}
      
      {/* Mentorship Request Modal */}
      {requestModalOpen && selectedMentor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Request Mentorship</h3>
              <div className="flex items-start space-x-4 mb-4">
                <img 
                  src={selectedMentor.profilePicture || 'https://i.pravatar.cc/150'} 
                  alt={selectedMentor.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-medium text-gray-900">{selectedMentor.name}</h4>
                  <p className="text-sm text-gray-500">{selectedMentor.role === 'faculty' ? 'Faculty' : 'Alumni'} • {selectedMentor.department}</p>
                </div>
              </div>
              <form onSubmit={handleSubmitMentorshipRequest}>
                <div className="mb-4">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Explain why you'd like this person to mentor you..."
                    value={requestMessage}
                    onChange={(e) => setRequestMessage(e.target.value)}
                    required
                  ></textarea>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Areas of interest (select up to 3)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(selectedMentor.skills || []).slice(0, 6).map(skill => (
                      <div key={skill} className="flex items-center">
                        <input
                          type="checkbox"
                          id={`skill-${skill}`}
                          checked={skillsFilter.includes(skill)}
                          onChange={() => toggleSkill(skill)}
                          className="mr-2"
                        />
                        <label htmlFor={`skill-${skill}`} className="text-sm text-gray-700">
                          {skill}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setRequestModalOpen(false)}
                    className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    Send Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(MentorshipPage);