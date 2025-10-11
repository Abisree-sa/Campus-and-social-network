import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Calendar, Users, Activity, ChevronRight, TrendingUp, ChevronDown } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types/user';

interface DashboardStatCard {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  color: string;
}

interface EngagementMetric {
  name: string;
  data: number[];
}

interface TopEvent {
  id: string;
  title: string;
  attendees: number;
  capacity: number;
  date: string;
}

interface RecentActivity {
  id: string;
  type: 'connection' | 'event' | 'mentorship';
  title: string;
  date: string;
  user?: {
    id: string;
    name: string;
    avatar: string;
  };
}

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [timeframe, setTimeframe] = useState<'weekly' | 'monthly' | 'yearly'>('monthly');
  const [isTimeframeOpen, setIsTimeframeOpen] = useState(false);

  const [stats, setStats] = useState<DashboardStatCard[]>([
    {
      title: 'Total Users',
      value: 1243,
      change: 12.5,
      icon: <Users className="h-6 w-6 text-primary-600" />,
      color: 'bg-primary-50 text-primary-700',
    },
    {
      title: 'Active Events',
      value: 37,
      change: 8.2,
      icon: <Calendar className="h-6 w-6 text-accent-600" />,
      color: 'bg-accent-50 text-accent-700',
    },
    {
      title: 'Mentorships',
      value: 156,
      change: 24.6,
      icon: <Activity className="h-6 w-6 text-secondary-600" />,
      color: 'bg-secondary-50 text-secondary-700',
    },
    {
      title: 'Engagement Rate',
      value: '68%',
      change: -3.2,
      icon: <TrendingUp className="h-6 w-6 text-green-600" />,
      color: 'bg-green-50 text-green-700',
    },
  ]);

  const [engagementMetrics, setEngagementMetrics] = useState<EngagementMetric[]>([
    {
      name: 'Event Participation',
      data: [65, 70, 82, 75, 90, 87, 95],
    },
    {
      name: 'New Connections',
      data: [40, 45, 55, 50, 62, 58, 70],
    },
    {
      name: 'Mentorship Sessions',
      data: [20, 22, 28, 25, 35, 40, 45],
    },
  ]);

  const [topEvents, setTopEvents] = useState<TopEvent[]>([
    {
      id: '1',
      title: 'Career Fair: Technology & Engineering',
      attendees: 245,
      capacity: 300,
      date: '2025-10-20',
    },
    {
      id: '2',
      title: 'Alumni Networking Mixer',
      attendees: 178,
      capacity: 200,
      date: '2025-10-25',
    },
    {
      id: '3',
      title: 'Workshop: Building Your Personal Brand',
      attendees: 120,
      capacity: 150,
      date: '2025-11-05',
    },
  ]);

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([
    {
      id: '1',
      type: 'connection',
      title: 'New connection request from Alex Johnson',
      date: '2025-10-11T14:30:00',
      user: {
        id: '101',
        name: 'Alex Johnson',
        avatar: 'https://i.pravatar.cc/150?img=33',
      },
    },
    {
      id: '2',
      type: 'event',
      title: 'You RSVP\'d to "Machine Learning Workshop"',
      date: '2025-10-10T16:45:00',
    },
    {
      id: '3',
      type: 'mentorship',
      title: 'New mentorship request from Emily Davis',
      date: '2025-10-09T11:20:00',
      user: {
        id: '102',
        name: 'Emily Davis',
        avatar: 'https://i.pravatar.cc/150?img=32',
      },
    },
    {
      id: '4',
      type: 'connection',
      title: 'Jane Smith accepted your connection request',
      date: '2025-10-08T09:15:00',
      user: {
        id: '103',
        name: 'Jane Smith',
        avatar: 'https://i.pravatar.cc/150?img=31',
      },
    },
    {
      id: '5',
      type: 'event',
      title: 'New event in your department: "Research Symposium"',
      date: '2025-10-07T13:50:00',
    },
  ]);

  // Role-specific metrics
  const [userMetrics, setUserMetrics] = useState({
    students: 750,
    alumni: 320,
    faculty: 95,
    admins: 15,
  });

  // For admin/faculty viewing user breakdown
  const [departmentBreakdown, setDepartmentBreakdown] = useState([
    { name: 'Computer Science', count: 280 },
    { name: 'Business', count: 210 },
    { name: 'Engineering', count: 195 },
    { name: 'Arts & Humanities', count: 170 },
    { name: 'Medicine', count: 110 },
    { name: 'Others', count: 215 },
  ]);

  // For mentorship stats
  const [mentorshipStats, setMentorshipStats] = useState({
    active: 78,
    pending: 45,
    completed: 33,
    satisfaction: '4.7/5',
  });

  // Sample dates for chart
  const chartDates = ['Sep 1', 'Sep 8', 'Sep 15', 'Sep 22', 'Sep 29', 'Oct 6', 'Oct 13'];

  const handleTimeframeChange = (newTimeframe: 'weekly' | 'monthly' | 'yearly') => {
    setTimeframe(newTimeframe);
    setIsTimeframeOpen(false);
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Format time for display
  const formatDateTime = (dateTimeString: string) => {
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' };
    return new Date(dateTimeString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-display font-bold text-secondary-900">Dashboard</h1>
        <p className="text-secondary-500">Welcome back, {user?.firstName}! Here's what's happening.</p>
      </header>

      {/* Timeframe selector */}
      <div className="mb-8 flex justify-end">
        <div className="relative">
          <button
            onClick={() => setIsTimeframeOpen(!isTimeframeOpen)}
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow-sm hover:bg-gray-50"
          >
            <span className="text-sm font-medium text-secondary-800">
              {timeframe === 'weekly' && 'Past Week'}
              {timeframe === 'monthly' && 'Past Month'}
              {timeframe === 'yearly' && 'Past Year'}
            </span>
            <ChevronDown className="h-4 w-4 text-secondary-500" />
          </button>

          {isTimeframeOpen && (
            <div className="absolute right-0 mt-2 w-36 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
              <div className="py-1">
                <button
                  onClick={() => handleTimeframeChange('weekly')}
                  className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100"
                >
                  Past Week
                </button>
                <button
                  onClick={() => handleTimeframeChange('monthly')}
                  className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100"
                >
                  Past Month
                </button>
                <button
                  onClick={() => handleTimeframeChange('yearly')}
                  className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100"
                >
                  Past Year
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-card p-6 hover:shadow-card-hover transition-shadow">
            <div className="flex justify-between">
              <div className={`p-3 rounded-lg ${stat.color}`}>{stat.icon}</div>
              <span
                className={`text-sm font-medium ${
                  stat.change >= 0 ? 'text-green-600' : 'text-red-600'
                } flex items-center`}
              >
                {stat.change >= 0 ? '+' : ''}
                {stat.change}%
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-secondary-900">{stat.value}</h2>
            <p className="text-secondary-500">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Two column layout for admin/faculty */}
      {(user?.role === UserRole.ADMIN || user?.role === UserRole.FACULTY) && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* User breakdown */}
          <div className="bg-white rounded-xl shadow-card p-6 lg:col-span-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-secondary-900">User Breakdown</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Students</span>
                <span className="text-secondary-900 font-medium">{userMetrics.students}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Alumni</span>
                <span className="text-secondary-900 font-medium">{userMetrics.alumni}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Faculty</span>
                <span className="text-secondary-900 font-medium">{userMetrics.faculty}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">Administrators</span>
                <span className="text-secondary-900 font-medium">{userMetrics.admins}</span>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-md font-medium text-secondary-900 mb-4">Department Distribution</h3>
              {departmentBreakdown.map((dept, index) => (
                <div key={index} className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-secondary-600">{dept.name}</span>
                    <span className="text-secondary-800">{dept.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full" 
                      style={{ width: `${(dept.count / 1180) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Engagement metrics chart */}
          <div className="bg-white rounded-xl shadow-card p-6 lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-secondary-900">Engagement Metrics</h2>
            </div>
            
            <div className="h-64">
              {/* Chart would go here - using placeholder */}
              <div className="w-full h-full flex items-end">
                {engagementMetrics[0].data.map((value, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div className="relative w-full flex flex-col items-center">
                      <div 
                        className="w-4 bg-primary-500 rounded-t" 
                        style={{ height: `${(value / 100) * 160}px` }}
                      ></div>
                      <div 
                        className="w-4 bg-accent-400 rounded-t mt-[-4px]" 
                        style={{ height: `${(engagementMetrics[1].data[index] / 100) * 160}px` }}
                      ></div>
                      <div 
                        className="w-4 bg-secondary-400 rounded-t mt-[-4px]" 
                        style={{ height: `${(engagementMetrics[2].data[index] / 100) * 160}px` }}
                      ></div>
                    </div>
                    <span className="text-xs text-secondary-500 mt-2">{chartDates[index]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center mt-6 space-x-8">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary-500 rounded-full mr-2"></div>
                <span className="text-sm text-secondary-600">Event Participation</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-accent-400 rounded-full mr-2"></div>
                <span className="text-sm text-secondary-600">New Connections</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-secondary-400 rounded-full mr-2"></div>
                <span className="text-sm text-secondary-600">Mentorships</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mentorship metrics for Admin */}
      {user?.role === UserRole.ADMIN && (
        <div className="bg-white rounded-xl shadow-card p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-secondary-900">Mentorship Program Metrics</h2>
            <Link to="/network/mentorship" className="text-primary-600 hover:text-primary-700 flex items-center text-sm">
              View Details <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-4 bg-primary-50 rounded-lg">
              <h3 className="text-secondary-500 text-sm">Active Mentorships</h3>
              <p className="text-2xl font-bold text-secondary-900 mt-1">{mentorshipStats.active}</p>
            </div>
            <div className="p-4 bg-accent-50 rounded-lg">
              <h3 className="text-secondary-500 text-sm">Pending Requests</h3>
              <p className="text-2xl font-bold text-secondary-900 mt-1">{mentorshipStats.pending}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="text-secondary-500 text-sm">Completed</h3>
              <p className="text-2xl font-bold text-secondary-900 mt-1">{mentorshipStats.completed}</p>
            </div>
            <div className="p-4 bg-secondary-50 rounded-lg">
              <h3 className="text-secondary-500 text-sm">Satisfaction Rating</h3>
              <p className="text-2xl font-bold text-secondary-900 mt-1">{mentorshipStats.satisfaction}</p>
            </div>
          </div>
        </div>
      )}

      {/* Popular events */}
      <div className="bg-white rounded-xl shadow-card p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-secondary-900">Popular Events</h2>
          <Link to="/events" className="text-primary-600 hover:text-primary-700 flex items-center text-sm">
            View All Events <ChevronRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
        
        <div className="space-y-4">
          {topEvents.map((event) => (
            <Link 
              key={event.id} 
              to={`/events/${event.id}`} 
              className="block p-4 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium text-secondary-900">{event.title}</h3>
                  <p className="text-sm text-secondary-500 mt-1">{formatDate(event.date)}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-secondary-900">{event.attendees}/{event.capacity}</div>
                  <div className="mt-1 w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full" 
                      style={{ width: `${(event.attendees / event.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent activity and suggestions split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-card p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-secondary-900">Recent Activity</h2>
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start p-3 hover:bg-gray-50 rounded-lg transition-colors">
                {activity.type === 'connection' && (
                  <div className="bg-primary-100 p-2 rounded-lg">
                    <Users className="h-5 w-5 text-primary-600" />
                  </div>
                )}
                {activity.type === 'event' && (
                  <div className="bg-accent-100 p-2 rounded-lg">
                    <Calendar className="h-5 w-5 text-accent-600" />
                  </div>
                )}
                {activity.type === 'mentorship' && (
                  <div className="bg-secondary-100 p-2 rounded-lg">
                    <Activity className="h-5 w-5 text-secondary-600" />
                  </div>
                )}
                <div className="ml-4 flex-1">
                  <p className="text-secondary-900">{activity.title}</p>
                  <p className="text-xs text-secondary-500 mt-1">{formatDateTime(activity.date)}</p>
                </div>
                {activity.user && (
                  <div className="ml-2">
                    <img 
                      src={activity.user.avatar} 
                      alt={activity.user.name} 
                      className="h-8 w-8 rounded-full"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Suggestions / Networking */}
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-secondary-900">Suggested Connections</h2>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center">
                <img src="https://i.pravatar.cc/150?img=20" alt="" className="w-10 h-10 rounded-full" />
                <div className="ml-3">
                  <h3 className="font-medium text-secondary-900">Robert Chen</h3>
                  <p className="text-sm text-secondary-500">Alumni • Computer Science</p>
                </div>
              </div>
              <p className="text-sm text-secondary-600 mt-2">Software Engineer at Tech Giant Inc.</p>
              <button className="mt-3 w-full bg-primary-50 text-primary-600 py-1 rounded-md text-sm font-medium hover:bg-primary-100 transition-colors">
                Connect
              </button>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center">
                <img src="https://i.pravatar.cc/150?img=29" alt="" className="w-10 h-10 rounded-full" />
                <div className="ml-3">
                  <h3 className="font-medium text-secondary-900">Sarah Williams</h3>
                  <p className="text-sm text-secondary-500">Faculty • Business</p>
                </div>
              </div>
              <p className="text-sm text-secondary-600 mt-2">Professor of Marketing, MBA Program</p>
              <button className="mt-3 w-full bg-primary-50 text-primary-600 py-1 rounded-md text-sm font-medium hover:bg-primary-100 transition-colors">
                Connect
              </button>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center">
                <img src="https://i.pravatar.cc/150?img=59" alt="" className="w-10 h-10 rounded-full" />
                <div className="ml-3">
                  <h3 className="font-medium text-secondary-900">Marcus Johnson</h3>
                  <p className="text-sm text-secondary-500">Alumni • Engineering</p>
                </div>
              </div>
              <p className="text-sm text-secondary-600 mt-2">Product Manager at Innovative Co.</p>
              <button className="mt-3 w-full bg-primary-50 text-primary-600 py-1 rounded-md text-sm font-medium hover:bg-primary-100 transition-colors">
                Connect
              </button>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-center">
            <div className="flex -space-x-2">
              <img src="https://i.pravatar.cc/150?img=1" alt="" className="w-6 h-6 border-2 border-white rounded-full" />
              <img src="https://i.pravatar.cc/150?img=2" alt="" className="w-6 h-6 border-2 border-white rounded-full" />
              <img src="https://i.pravatar.cc/150?img=3" alt="" className="w-6 h-6 border-2 border-white rounded-full" />
            </div>
            <span className="ml-2 text-xs text-secondary-500">+45 more suggestions</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;