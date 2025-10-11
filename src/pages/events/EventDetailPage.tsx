import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Users, 
  Star, 
  Share2, 
  ExternalLink, 
  Check,
  X,
  Edit,
  Trash2,
  AlertTriangle,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Event } from '@/types/event';

type RSVPStatus = 'going' | 'not_going' | 'maybe';

const EventDetailPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rsvpStatus, setRsvpStatus] = useState<RSVPStatus | null>(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  
  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      setError(null);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      try {
        // In a real app, this would be an API call
        const mockEvent = {
          id: eventId || '1',
          title: 'Tech Industry Career Fair',
          description: 'Connect with top tech companies for internships and full-time opportunities. Representatives from Google, Microsoft, Amazon, Apple, and many more startups and established companies will be present. Bring your resume and be prepared for on-the-spot interviews.\n\nThis is a great opportunity for students from Computer Science, Engineering, Business, and related fields to find internships and full-time positions. Dress code is business casual.',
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
            count: 210,
            users: [
              {
                id: '101',
                name: 'John Doe',
                email: 'john.doe@university.edu',
                role: 'student',
                profilePhoto: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
                createdAt: '2025-01-01T00:00:00Z',
                updatedAt: '2025-01-01T00:00:00Z'
              },
              {
                id: '102',
                name: 'Jane Smith',
                email: 'jane.smith@university.edu',
                role: 'student',
                profilePhoto: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
                createdAt: '2025-01-01T00:00:00Z',
                updatedAt: '2025-01-01T00:00:00Z'
              }
            ]
          },
          rsvpDeadline: '2025-10-24T23:59:59Z',
          feedback: {
            rating: 4.5,
            count: 120
          },
          createdAt: '2025-09-15T00:00:00Z',
          updatedAt: '2025-09-15T00:00:00Z'
        } as Event;
        
        setEvent(mockEvent);
        
        // Simulate RSVP status
        if (isAuthenticated) {
          const randomStatus = Math.floor(Math.random() * 4);
          if (randomStatus === 0) setRsvpStatus('going');
          else if (randomStatus === 1) setRsvpStatus('not_going');
          else if (randomStatus === 2) setRsvpStatus('maybe');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load event');
      } finally {
        setLoading(false);
      }
    };
    
    fetchEvent();
  }, [eventId, isAuthenticated]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hourNum = parseInt(hours, 10);
    const period = hourNum >= 12 ? 'PM' : 'AM';
    const hour12 = hourNum % 12 || 12;
    return `${hour12}:${minutes} ${period}`;
  };

  const handleRSVP = (status: RSVPStatus) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { redirect: `/events/${eventId}` } });
      return;
    }
    
    // Set loading state for RSVP if needed
    setRsvpStatus(status);
    
    // In a real app, this would be an API call
    console.log(`RSVP: ${status} for event ${eventId}`);
  };

  const handleDeleteEvent = () => {
    // In a real app, this would be an API call
    console.log(`Delete event ${eventId}`);
    navigate('/events');
  };

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-64 bg-secondary-100 rounded-lg mb-6"></div>
        <div className="h-10 bg-secondary-100 rounded w-1/2 mb-4"></div>
        <div className="h-4 bg-secondary-100 rounded w-1/3 mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="h-40 bg-secondary-100 rounded-lg mb-6"></div>
            <div className="h-40 bg-secondary-100 rounded-lg"></div>
          </div>
          <div>
            <div className="h-64 bg-secondary-100 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md">
        {error || 'Failed to load event details'}
      </div>
    );
  }

  const isHost = user && event.hostId === user.id;
  const isAdmin = user && user.role === 'admin';
  const canEdit = isHost || isAdmin;
  const isPast = new Date(event.date) < new Date();
  const rsvpDeadlinePassed = event.rsvpDeadline && new Date(event.rsvpDeadline) < new Date();

  return (
    <div>
      {/* Cover image */}
      <div className="relative h-64 md:h-80 rounded-lg overflow-hidden mb-6">
        {event.coverImage ? (
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-primary-100 flex items-center justify-center">
            <Calendar className="h-16 w-16 text-primary-400" />
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
          <div className="inline-block px-3 py-1 rounded-full bg-primary-600 text-white text-sm font-medium capitalize mb-2">
            {event.category.replace('_', ' ')}
          </div>
          <h1 className="text-white text-3xl md:text-4xl font-bold">{event.title}</h1>
        </div>
      </div>
      
      {/* Admin actions */}
      {canEdit && (
        <div className="mb-6 flex flex-wrap gap-3">
          <Link to={`/events/${event.id}/edit`} className="btn btn-outline inline-flex items-center">
            <Edit size={16} className="mr-2" />
            Edit Event
          </Link>
          <button 
            onClick={() => setShowConfirmDelete(true)}
            className="btn btn-outline text-red-600 border-red-200 hover:bg-red-50 inline-flex items-center"
          >
            <Trash2 size={16} className="mr-2" />
            Delete Event
          </button>
        </div>
      )}
      
      {/* Delete confirmation modal */}
      {showConfirmDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
            <div className="flex items-center text-red-600 mb-4">
              <AlertTriangle size={24} className="mr-2" />
              <h3 className="text-lg font-semibold">Delete Event</h3>
            </div>
            <p className="mb-4 text-secondary-700">
              Are you sure you want to delete this event? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setShowConfirmDelete(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button 
                onClick={handleDeleteEvent}
                className="btn bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Main content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column - Event details */}
        <div className="md:col-span-2 space-y-6">
          {/* Event info */}
          <section className="bg-white rounded-lg shadow-card p-6">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
              <div className="flex items-center text-secondary-700">
                <Calendar size={20} className="mr-2 text-primary-600" />
                <span>{formatDate(event.date)}</span>
              </div>
              
              <div className="flex items-center text-secondary-700">
                <Clock size={20} className="mr-2 text-primary-600" />
                <span>{formatTime(event.startTime)} - {formatTime(event.endTime)}</span>
              </div>
              
              <div className="flex items-center text-secondary-700">
                <MapPin size={20} className="mr-2 text-primary-600" />
                <span>
                  {event.location.type === 'virtual' ? 'Virtual Event' : event.location.details}
                  {event.location.type === 'hybrid' && ' (Hybrid)'}
                </span>
              </div>
            </div>
            
            {event.department && (
              <div className="mb-4 flex items-center">
                <span className="text-sm bg-secondary-100 text-secondary-700 px-2 py-1 rounded">
                  Department: {event.department}
                </span>
              </div>
            )}
            
            {/* Event description */}
            <div className="text-secondary-700 whitespace-pre-line">
              {event.description}
            </div>
            
            {/* Virtual event link */}
            {(event.location.type === 'virtual' || event.location.type === 'hybrid') && event.location.link && (
              <div className="mt-6 p-4 bg-primary-50 rounded-lg border border-primary-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-primary-800">Virtual Meeting Link</h4>
                    <p className="text-sm text-primary-700">
                      {isPast ? 'This event has ended' : 'Join the virtual event via the link below'}
                    </p>
                  </div>
                  
                  <a
                    href={event.location.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${isPast ? 'btn-outline' : 'btn-primary'} inline-flex items-center`}
                  >
                    <ExternalLink size={16} className="mr-2" />
                    {isPast ? 'View Recording' : 'Join Now'}
                  </a>
                </div>
              </div>
            )}
          </section>
          
          {/* Host info */}
          <section className="bg-white rounded-lg shadow-card p-6">
            <h2 className="text-lg font-semibold mb-4">Hosted by</h2>
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0">
                <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-700 font-bold text-xl">
                    {event.host.name.charAt(0)}
                  </span>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-secondary-900">
                  {event.host.name}
                </h3>
                <p className="text-sm text-secondary-600">
                  {event.host.role === 'admin' ? 'Administrator' : 
                   event.host.role === 'faculty' ? 'Faculty Member' : 
                   event.host.role === 'student' ? 'Student' : 'Alumni'}
                </p>
              </div>
              
              <div className="ml-auto">
                <button 
                  className="btn btn-outline text-sm inline-flex items-center"
                  onClick={() => navigate(`/messages/${event.host.id}`)}
                >
                  <MessageSquare size={16} className="mr-1" />
                  Contact
                </button>
              </div>
            </div>
          </section>
          
          {/* Attendees section */}
          <section className="bg-white rounded-lg shadow-card p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Attendees ({event.attendees.count})</h2>
              {event.capacity && (
                <span className="text-sm text-secondary-600">
                  {event.attendees.count}/{event.capacity} spots filled
                </span>
              )}
            </div>
            
            <div className="mb-4 relative w-full bg-secondary-200 rounded-full h-2">
              <div 
                className="absolute top-0 left-0 h-2 bg-primary-500 rounded-full" 
                style={{ width: `${event.capacity ? (event.attendees.count / event.capacity) * 100 : 100}%` }}
              ></div>
            </div>
            
            {event.attendees.users && event.attendees.users.length > 0 && (
              <div className="space-y-3 mt-4">
                <h3 className="text-sm font-medium text-secondary-700">People you may know</h3>
                {event.attendees.users.slice(0, 3).map(attendee => (
                  <div key={attendee.id} className="flex items-center">
                    <Link to={`/profile/${attendee.id}`} className="flex items-center flex-1">
                      <div className="w-8 h-8 rounded-full overflow-hidden mr-3 flex-shrink-0">
                        {attendee.profilePhoto ? (
                          <img 
                            src={attendee.profilePhoto} 
                            alt={attendee.name} 
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                            <span className="text-primary-700 font-medium text-xs">
                              {attendee.name.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>
                      <span className="text-sm text-secondary-900">{attendee.name}</span>
                    </Link>
                  </div>
                ))}
                
                {event.attendees.count > 3 && (
                  <button className="text-sm text-primary-600 hover:text-primary-700 mt-2">
                    View all attendees
                  </button>
                )}
              </div>
            )}
          </section>
        </div>
        
        {/* Right column - RSVP and info */}
        <div className="space-y-6">
          {/* RSVP card */}
          <section className="bg-white rounded-lg shadow-card p-6 sticky top-24">
            {isPast ? (
              <div>
                <div className="mb-4">
                  <span className="inline-block bg-secondary-100 text-secondary-700 rounded-full px-3 py-1 text-sm">
                    This event has ended
                  </span>
                </div>
                
                {event.feedback && (
                  <div className="flex items-center space-x-1 mb-4">
                    <Star className="text-yellow-500 h-5 w-5" fill="currentColor" />
                    <span className="font-medium">{event.feedback.rating}</span>
                    <span className="text-secondary-500">({event.feedback.count} ratings)</span>
                  </div>
                )}
                
                <button className="btn btn-outline w-full mb-2">
                  View Photos
                </button>
                
                <button className="btn btn-outline w-full">
                  <Share2 size={16} className="mr-2" />
                  Share
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  {rsvpStatus ? 'Your RSVP' : 'Will you attend?'}
                </h3>
                
                {rsvpDeadlinePassed ? (
                  <div className="text-secondary-600 mb-4">
                    <AlertTriangle size={16} className="inline mr-1 text-secondary-500" />
                    RSVP deadline has passed
                  </div>
                ) : (
                  <div className="space-y-2 mb-4">
                    <button
                      onClick={() => handleRSVP('going')}
                      className={`w-full py-2 px-4 rounded-md text-left ${
                        rsvpStatus === 'going'
                          ? 'bg-green-500 text-white'
                          : 'bg-white border border-secondary-300 text-secondary-900 hover:bg-secondary-50'
                      }`}
                    >
                      <div className="flex items-center">
                        {rsvpStatus === 'going' ? (
                          <Check size={16} className="mr-2" />
                        ) : (
                          <div className="w-4 h-4 mr-2" />
                        )}
                        <span>Going</span>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => handleRSVP('maybe')}
                      className={`w-full py-2 px-4 rounded-md text-left ${
                        rsvpStatus === 'maybe'
                          ? 'bg-yellow-500 text-white'
                          : 'bg-white border border-secondary-300 text-secondary-900 hover:bg-secondary-50'
                      }`}
                    >
                      <div className="flex items-center">
                        {rsvpStatus === 'maybe' ? (
                          <Check size={16} className="mr-2" />
                        ) : (
                          <div className="w-4 h-4 mr-2" />
                        )}
                        <span>Maybe</span>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => handleRSVP('not_going')}
                      className={`w-full py-2 px-4 rounded-md text-left ${
                        rsvpStatus === 'not_going'
                          ? 'bg-red-500 text-white'
                          : 'bg-white border border-secondary-300 text-secondary-900 hover:bg-secondary-50'
                      }`}
                    >
                      <div className="flex items-center">
                        {rsvpStatus === 'not_going' ? (
                          <Check size={16} className="mr-2" />
                        ) : (
                          <div className="w-4 h-4 mr-2" />
                        )}
                        <span>Not going</span>
                      </div>
                    </button>
                  </div>
                )}
                
                <div className="flex justify-between items-center text-sm mb-4">
                  <div className="flex items-center">
                    <Users size={16} className="mr-2 text-secondary-600" />
                    <span>{event.attendees.count} going</span>
                  </div>
                  
                  {event.capacity && (
                    <span className="text-secondary-600">
                      {event.capacity - event.attendees.count} spots left
                    </span>
                  )}
                </div>
                
                {event.rsvpDeadline && (
                  <div className="text-sm text-secondary-600 mb-4">
                    <span className="font-medium">RSVP by:</span> {formatDate(event.rsvpDeadline)}
                  </div>
                )}
                
                <button className="btn btn-outline w-full">
                  <Share2 size={16} className="mr-2" />
                  Share Event
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default React.memo(EventDetailPage);