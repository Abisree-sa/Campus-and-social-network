import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, BookOpen, ChevronRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Event } from '@/types/event';
import { User } from '@/types/user';

// Mock data
const upcomingEvents: Event[] = [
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
  }
];

const recommendedMentors: User[] = [
  {
    id: '101',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@university.edu',
    role: 'faculty',
    profilePhoto: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    bio: 'Professor of Computer Science with 15+ years in the industry. Specializing in machine learning and AI ethics.',
    skills: ['Machine Learning', 'AI Ethics', 'Python', 'Research Methods'],
    department: 'Computer Science',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '102',
    name: 'James Wilson',
    email: 'james.wilson@university.edu',
    role: 'alumni',
    profilePhoto: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    bio: 'Senior Software Engineer at Google. Class of 2018. Happy to help with career advice and interview prep.',
    skills: ['Software Engineering', 'System Design', 'Interview Coaching', 'Career Planning'],
    department: 'Computer Science',
    graduationYear: 2018,
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z'
  },
  {
    id: '103',
    name: 'Michelle Chen',
    email: 'michelle.chen@university.edu',
    role: 'alumni',
    profilePhoto: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    bio: 'Product Manager at Spotify. Passionate about helping students transition from academic to professional environments.',
    skills: ['Product Management', 'UX Design', 'Agile Methodologies', 'Career Transition'],
    department: 'Business',
    graduationYear: 2019,
    createdAt: '2024-03-05T00:00:00Z',
    updatedAt: '2024-03-05T00:00:00Z'
  }
];

const activityFeed = [
  {
    id: '1',
    type: 'event_created',
    content: 'New event: "Graduate School Information Session" has been posted',
    timestamp: '2025-10-10T13:45:00Z'
  },
  {
    id: '2',
    type: 'connection_accepted',
    content: 'Prof. David Miller accepted your connection request',
    timestamp: '2025-10-09T09:23:00Z'
  },
  {
    id: '3',
    type: 'mentorship_request',
    content: 'You received a new mentorship request from Alex Johnson',
    timestamp: '2025-10-08T16:12:00Z'
  },
  {
    id: '4',
    type: 'event_reminder',
    content: 'Reminder: "Resume Workshop" starts tomorrow at 2:00 PM',
    timestamp: '2025-10-07T10:30:00Z'
  }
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

const HomePage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-48 bg-secondary-100 rounded-lg mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-64 bg-secondary-100 rounded-lg"></div>
          <div className="h-64 bg-secondary-100 rounded-lg"></div>
          <div className="h-64 bg-secondary-100 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      {!isAuthenticated ? (
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-lg overflow-hidden">
          <div className="p-6 md:p-8 md:flex items-center">
            <div className="md:w-3/5 md:pr-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                Connect with Your Campus Community
              </h1>
              <p className="text-primary-50 mb-6 text-lg">
                Discover events, build your professional network, and find mentorship opportunities - all in one place.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/register" className="btn bg-white text-primary-700 hover:bg-primary-50">
                  Join Now
                </Link>
                <Link to="/login" className="btn bg-primary-700 text-white border border-primary-400 hover:bg-primary-800">
                  Sign In
                </Link>
              </div>
            </div>
            <div className="hidden md:block md:w-2/5 mt-6 md:mt-0">
              <img 
                src="https://images.pexels.com/photos/7092613/pexels-photo-7092613.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Campus students collaborating" 
                className="rounded-lg shadow-lg object-cover h-64 w-full"
              />
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-white rounded-lg overflow-hidden shadow-card">
          <div className="p-6 border-b border-secondary-200">
            <h2 className="text-xl font-semibold">Welcome, {user?.name}</h2>
            <p className="text-secondary-600">Here's what's happening in your campus community</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
            <div className="flex flex-col items-center p-4 bg-primary-50 rounded-lg">
              <Calendar className="h-8 w-8 text-primary-600 mb-2" />
              <h3 className="font-semibold">Upcoming Events</h3>
              <p className="text-3xl font-bold text-primary-700">{upcomingEvents.length}</p>
              <Link to="/events" className="text-sm text-primary-600 hover:text-primary-700 mt-2 flex items-center">
                View all <ChevronRight size={16} />
              </Link>
            </div>
            
            <div className="flex flex-col items-center p-4 bg-secondary-50 rounded-lg">
              <Users className="h-8 w-8 text-secondary-600 mb-2" />
              <h3 className="font-semibold">Your Network</h3>
              <p className="text-3xl font-bold text-secondary-700">12</p>
              <Link to="/network" className="text-sm text-secondary-600 hover:text-secondary-700 mt-2 flex items-center">
                View connections <ChevronRight size={16} />
              </Link>
            </div>
            
            <div className="flex flex-col items-center p-4 bg-accent-50 rounded-lg">
              <BookOpen className="h-8 w-8 text-accent-600 mb-2" />
              <h3 className="font-semibold">Mentorship</h3>
              <p className="text-3xl font-bold text-accent-700">3</p>
              <Link to="/mentorship" className="text-sm text-accent-600 hover:text-accent-700 mt-2 flex items-center">
                View opportunities <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Upcoming Events Section */}
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Upcoming Events</h2>
            <Link to="/events" className="text-sm text-primary-600 hover:text-primary-700 flex items-center">
              View all <ChevronRight size={16} />
            </Link>
          </div>

          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <Link 
                key={event.id} 
                to={`/events/${event.id}`} 
                className="block bg-white rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div className="md:flex">
                  <div className="md:w-1/3 h-40 md:h-auto">
                    <img 
                      src={event.coverImage} 
                      alt={event.title} 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4 md:w-2/3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center text-xs font-medium text-primary-600 mb-1">
                        <span className="capitalize">{event.category.replace('_', ' ')}</span>
                        {event.department && (
                          <>
                            <span className="mx-1">•</span>
                            <span>{event.department}</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-semibold text-lg mb-1">{event.title}</h3>
                      <p className="text-secondary-600 text-sm line-clamp-2 mb-2">{event.description}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between mt-2">
                      <div className="text-sm text-secondary-700">
                        <div className="font-medium">{formatDate(event.date)}</div>
                        <div>{formatTime(event.startTime)} - {formatTime(event.endTime)}</div>
                      </div>
                      <div className="flex items-center text-sm text-secondary-600">
                        <span className="font-medium">{event.attendees.count} attending</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">
          {/* Recommended Mentors Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Recommended Mentors</h2>
              <Link to="/mentorship" className="text-sm text-primary-600 hover:text-primary-700 flex items-center">
                View all <ChevronRight size={16} />
              </Link>
            </div>

            <div className="space-y-3">
              {recommendedMentors.map((mentor) => (
                <Link 
                  key={mentor.id} 
                  to={`/profile/${mentor.id}`} 
                  className="flex items-center p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-3 flex-shrink-0">
                    {mentor.profilePhoto ? (
                      <img 
                        src={mentor.profilePhoto} 
                        alt={mentor.name} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                        <span className="text-primary-700 font-medium text-lg">
                          {mentor.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-secondary-900 truncate">{mentor.name}</h4>
                    <p className="text-xs text-secondary-500">
                      {mentor.role === 'faculty' ? 'Faculty' : 'Alumni'} • {mentor.department}
                    </p>
                    <p className="text-xs text-secondary-700 truncate">
                      {mentor.skills && mentor.skills.slice(0, 2).join(', ')}
                      {mentor.skills && mentor.skills.length > 2 ? '...' : ''}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Activity Feed Section */}
          {isAuthenticated && (
            <section>
              <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
              <div className="bg-white rounded-lg shadow-card p-4">
                <ul className="space-y-3">
                  {activityFeed.map((activity) => (
                    <li key={activity.id} className="text-sm border-b border-secondary-100 pb-2 last:border-0 last:pb-0">
                      <p className="text-secondary-800">{activity.content}</p>
                      <p className="text-xs text-secondary-500 mt-1">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Call to Action Section (only for non-authenticated users) */}
      {!isAuthenticated && (
        <section className="bg-secondary-50 rounded-lg p-6 md:p-8 border border-secondary-200 mt-12">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-2xl font-bold mb-2">Ready to join your campus community?</h2>
              <p className="text-secondary-600 mb-4 md:mb-0">
                Create an account to connect with peers, find mentors, and stay updated on events.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/register" className="btn btn-primary">
                Sign Up Now
              </Link>
              <Link to="/login" className="btn btn-outline">
                Learn More
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default React.memo(HomePage);