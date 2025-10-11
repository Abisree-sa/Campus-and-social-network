import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Edit, MapPin, Calendar, Briefcase, ExternalLink, Linkedin, Github, Mail, Plus, Check } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { UserProfile } from '@/types/user';

interface ProfilePageProps {
  isEditing?: boolean;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ isEditing = false }) => {
  const { userId } = useParams<{ userId: string }>();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isPendingConnection, setIsPendingConnection] = useState(false);
  const [isSendingRequest, setIsSendingRequest] = useState(false);

  // Mock profile data for demonstration
  const mockProfile: UserProfile = {
    id: userId || '1',
    name: 'John Student',
    email: 'student@university.edu',
    role: 'student',
    profilePhoto: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    bio: 'Computer Science student passionate about AI, machine learning, and software development. Looking for mentorship and internship opportunities in tech.',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Machine Learning'],
    interests: ['Artificial Intelligence', 'Web Development', 'Data Science', 'Hackathons'],
    department: 'Computer Science',
    graduationYear: 2025,
    professionalLinks: {
      linkedin: 'https://linkedin.com/in/johnstudent',
      github: 'https://github.com/johnstudent'
    },
    connections: 34,
    pendingRequests: 3,
    endorsements: [
      { skill: 'JavaScript', count: 7 },
      { skill: 'React', count: 5 },
      { skill: 'Python', count: 3 }
    ],
    mentorshipCount: 1,
    createdAt: '2024-05-15T00:00:00Z',
    updatedAt: '2024-09-20T00:00:00Z'
  };

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError(null);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      try {
        // In a real app, this would be an API call
        setProfile(mockProfile);
        
        // Check if connected or pending (mock logic)
        if (currentUser) {
          // This would use real data in a production app
          setIsConnected(Math.random() > 0.5);
          setIsPendingConnection(!isConnected && Math.random() > 0.5);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfile();
  }, [userId, currentUser]);

  const handleConnect = async () => {
    if (!currentUser) return;
    
    setIsSendingRequest(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsPendingConnection(true);
    setIsSendingRequest(false);
  };

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-48 bg-secondary-100 rounded-lg mb-6"></div>
        <div className="flex">
          <div className="h-32 w-32 bg-secondary-100 rounded-full mr-6"></div>
          <div className="flex-1">
            <div className="h-8 bg-secondary-100 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-secondary-100 rounded w-1/2 mb-6"></div>
            <div className="h-20 bg-secondary-100 rounded mb-4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md">
        {error || 'Failed to load profile'}
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === profile.id;

  return (
    <div>
      {/* Cover image */}
      <div className="h-48 bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg overflow-hidden relative">
        {isOwnProfile && !isEditing && (
          <Link 
            to="/profile/edit" 
            className="absolute top-4 right-4 bg-white text-secondary-700 rounded-full p-2 shadow-md hover:bg-secondary-100"
          >
            <Edit size={18} />
          </Link>
        )}
      </div>
      
      {/* Profile content */}
      <div className="mt-[-4rem] px-4">
        <div className="flex flex-col md:flex-row">
          {/* Profile photo */}
          <div className="mx-auto md:mx-0 mb-4 md:mb-0">
            <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-white shadow-md">
              {profile.profilePhoto ? (
                <img 
                  src={profile.profilePhoto} 
                  alt={profile.name}
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-700 font-bold text-4xl">
                    {profile.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>
          
          {/* Profile info */}
          <div className="flex-1 md:ml-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <div>
                <h1 className="text-2xl font-bold">{profile.name}</h1>
                <p className="text-secondary-600 mb-2">
                  <span className="capitalize">{profile.role}</span>
                  {profile.department && ` • ${profile.department}`}
                </p>
                
                <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                  {profile.graduationYear && (
                    <span className="inline-flex items-center text-xs bg-secondary-100 text-secondary-700 px-2 py-1 rounded">
                      <Calendar size={12} className="mr-1" />
                      {profile.role === 'student' ? 'Class of ' : 'Graduated '} 
                      {profile.graduationYear}
                    </span>
                  )}
                  
                  {profile.department && (
                    <span className="inline-flex items-center text-xs bg-secondary-100 text-secondary-700 px-2 py-1 rounded">
                      <Briefcase size={12} className="mr-1" />
                      {profile.department}
                    </span>
                  )}
                </div>
              </div>
              
              {!isOwnProfile && currentUser && (
                <div className="mt-4 md:mt-0 flex justify-center">
                  {isConnected ? (
                    <button 
                      className="btn btn-outline inline-flex items-center text-sm"
                      disabled
                    >
                      <Check size={16} className="mr-1" />
                      Connected
                    </button>
                  ) : isPendingConnection ? (
                    <button 
                      className="btn btn-outline inline-flex items-center text-sm"
                      disabled
                    >
                      Pending
                    </button>
                  ) : (
                    <button 
                      onClick={handleConnect}
                      className="btn btn-primary inline-flex items-center text-sm"
                      disabled={isSendingRequest}
                    >
                      {isSendingRequest ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin mr-2"></span>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Plus size={16} className="mr-1" />
                          Connect
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
            
            {/* Bio */}
            <p className="text-secondary-700 mt-4 max-w-3xl">
              {profile.bio}
            </p>
          </div>
        </div>
        
        {/* Profile content grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {/* Main content */}
          <div className="md:col-span-2">
            {/* Skills section */}
            <section className="bg-white rounded-lg shadow-card p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Skills & Expertise</h2>
              <div className="flex flex-wrap gap-2 mb-2">
                {profile.skills?.map((skill, index) => (
                  <div 
                    key={index} 
                    className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm flex items-center"
                  >
                    {skill}
                    {profile.endorsements?.find(e => e.skill === skill)?.count && (
                      <span className="ml-2 bg-primary-100 text-primary-800 text-xs px-1.5 py-0.5 rounded-full">
                        {profile.endorsements?.find(e => e.skill === skill)?.count}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
            
            {/* Interests section */}
            {profile.interests && profile.interests.length > 0 && (
              <section className="bg-white rounded-lg shadow-card p-6 mb-6">
                <h2 className="text-lg font-semibold mb-4">Interests</h2>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest, index) => (
                    <span 
                      key={index} 
                      className="bg-secondary-50 text-secondary-700 px-3 py-1 rounded-full text-sm"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact info */}
            <section className="bg-white rounded-lg shadow-card p-6">
              <h2 className="text-lg font-semibold mb-4">Contact & Links</h2>
              
              <ul className="space-y-3">
                <li className="flex items-center text-secondary-700">
                  <Mail size={16} className="mr-3 text-secondary-500" />
                  <a 
                    href={`mailto:${profile.email}`} 
                    className="text-primary-600 hover:text-primary-800"
                  >
                    {profile.email}
                  </a>
                </li>
                
                {profile.professionalLinks?.linkedin && (
                  <li className="flex items-center text-secondary-700">
                    <Linkedin size={16} className="mr-3 text-secondary-500" />
                    <a 
                      href={profile.professionalLinks.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-800 flex items-center"
                    >
                      LinkedIn
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </li>
                )}
                
                {profile.professionalLinks?.github && (
                  <li className="flex items-center text-secondary-700">
                    <Github size={16} className="mr-3 text-secondary-500" />
                    <a 
                      href={profile.professionalLinks.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-800 flex items-center"
                    >
                      GitHub
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </li>
                )}
                
                {profile.professionalLinks?.website && (
                  <li className="flex items-center text-secondary-700">
                    <ExternalLink size={16} className="mr-3 text-secondary-500" />
                    <a 
                      href={profile.professionalLinks.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-800 flex items-center"
                    >
                      Personal Website
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </li>
                )}
              </ul>
            </section>
            
            {/* Network stats */}
            <section className="bg-white rounded-lg shadow-card p-6">
              <h2 className="text-lg font-semibold mb-4">Network</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-secondary-50 rounded-lg">
                  <p className="text-2xl font-bold text-secondary-900">{profile.connections}</p>
                  <p className="text-sm text-secondary-600">Connections</p>
                </div>
                
                {profile.role !== 'student' && (
                  <div className="text-center p-3 bg-primary-50 rounded-lg">
                    <p className="text-2xl font-bold text-primary-700">{profile.mentorshipCount || 0}</p>
                    <p className="text-sm text-primary-600">Mentees</p>
                  </div>
                )}
                
                {profile.role === 'student' && (
                  <div className="text-center p-3 bg-primary-50 rounded-lg">
                    <p className="text-2xl font-bold text-primary-700">{profile.mentorshipCount || 0}</p>
                    <p className="text-sm text-primary-600">Mentors</p>
                  </div>
                )}
              </div>
              
              <div className="mt-4">
                <Link 
                  to={`/network?userId=${profile.id}`}
                  className="text-sm text-primary-600 hover:text-primary-700 flex items-center justify-center"
                >
                  View connections
                  <ChevronRight size={16} className="ml-1" />
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

// Import for ChevronRight (this wasn't imported at the top)
import { ChevronRight } from 'lucide-react';

export default React.memo(ProfilePage);