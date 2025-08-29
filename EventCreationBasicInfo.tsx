import React, { useState } from 'react';

// Placeholder images - in a real implementation, these would be actual image URLs
const placeholderImages = {
  logo: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjEiIGhlaWdodD0iNDIiIHZpZXdCb3g9IjAgMCA2MSA0MiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYxIiBoZWlnaHQ9IjQyIiBmaWxsPSIjMDA5NkZGIi8+Cjx0ZXh0IHg9IjMwLjUiIHk9IjIxIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIxMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+TE9HTzwvdGV4dD4KPHN2Zz4=',
  avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiM5Q0E4QjgiLz4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxMiIgcj0iNSIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTI2IDI4QzI2IDIyLjQ3NzIgMjEuNTIyOCAxOCAxNiAxOEM4LjQ3NzE1IDE4IDQgMjIuNDc3MiA0IDI4IiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4=',
  searchIcon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNyIgY3k9IjciIHI9IjMiIHN0cm9rZT0iIzVDNUM1QyIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KPHBhdGggZD0iTTExIDExTDE0IDE0IiBzdHJva2U9IiM1QzVDNUMiIHN0cm9rZS13aWR0aD0iMS41Ii8+Cjwvc3ZnPg==',
  topicIcon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiNCQTAxRkYiLz4KPHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTIiIGhlaWdodD0iMTIiIGZpbGw9IndoaXRlIiByeD0iMiIvPgo8L3N2Zz4=',
  bannerBg: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDIxIiBoZWlnaHQ9IjIxOCIgdmlld0JveD0iMCAwIDQyMSAyMTgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MjEiIGhlaWdodD0iMjE4IiBmaWxsPSIjRkVGM0Q5Ii8+CjxwYXRoIGQ9Ik0wIDIxOEw0MjEgMjE4VjBMMCAwVjIxOFoiIGZpbGw9InVybCgjZ3JhZGllbnQwX2xpbmVhcikiLz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0iZ3JhZGllbnQwX2xpbmVhciIgeDE9IjAiIHkxPSIwIiB4Mj0iNDIxIiB5Mj0iMjE4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGRkUzQTIiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRkZDNzY2Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHN2Zz4='
};

// Icon components
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="3" stroke="#5C5C5C" strokeWidth="1.5"/>
    <path d="M11 11L14 14" stroke="#5C5C5C" strokeWidth="1.5"/>
  </svg>
);

const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M2 4h12M4 8h8M6 12h4" stroke="#5C5C5C" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M11.5 2.5L13.5 4.5L5 13H3V11L11.5 2.5Z" stroke="#5C5C5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 6L8 10L12 6" stroke="#5C5C5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8L6 11L13 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M15 5L5 15M5 5L15 15" stroke="#5C5C5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <rect x="3" y="4" width="14" height="12" rx="2" ry="2" stroke="#5C5C5C" strokeWidth="1.5"/>
    <line x1="16" y1="2" x2="16" y2="6" stroke="#5C5C5C" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="4" y1="2" x2="4" y2="6" stroke="#5C5C5C" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="3" y1="10" x2="17" y2="10" stroke="#5C5C5C" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 3V13M3 8H13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TimeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke="#5C5C5C" strokeWidth="1.5"/>
    <path d="M8 4V8L10.5 10.5" stroke="#5C5C5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Button components
const Button = ({ 
  variant = 'primary', 
  size = 'medium', 
  children, 
  className = '',
  ...props 
}: {
  variant?: 'primary' | 'outline' | 'icon';
  size?: 'small' | 'medium' | 'large';
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-full transition-colors";
  
  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "bg-white text-blue-600 border border-gray-500 hover:bg-gray-50",
    icon: "bg-white border border-gray-500 hover:bg-gray-50"
  };
  
  const sizeClasses = {
    small: "px-3 py-1 text-sm h-8",
    medium: "px-4 py-1 text-sm h-8",
    large: "px-6 py-2 text-base h-10"
  };
  
  return (
    <button 
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// Calendar component
const Calendar = ({ selectedDate, onDateSelect, sessions, onAddSession }: {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  sessions: Array<{ id: string; date: Date; time: string; duration: string; title: string }>;
  onAddSession: (date: Date) => void;
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };
  
  const isSameDay = (date1: Date | null, date2: Date | null) => {
    if (!date1 || !date2) return false;
    return date1.toDateString() === date2.toDateString();
  };
  
  const getSessionsForDate = (date: Date) => {
    return sessions.filter(session => isSameDay(session.date, date));
  };
  
  const days = getDaysInMonth(currentMonth);
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };
  
  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  
  return (
    <div className="p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Schedule Sessions</h3>
        <div className="flex items-center gap-4">
          <button onClick={prevMonth} className="p-1 hover:bg-gray-100 rounded">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="#5C5C5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className="text-lg font-medium min-w-[140px] text-center">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </span>
          <button onClick={nextMonth} className="p-1 hover:bg-gray-100 rounded">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="#5C5C5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      
      {/* Calendar Grid */}
      <div className="mb-6">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="p-2 text-center text-sm font-medium text-gray-600">
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => {
            if (!day) {
              return <div key={index} className="p-2 h-10"></div>;
            }
            
            const isSelected = isSameDay(day, selectedDate);
            const daysSessions = getSessionsForDate(day);
            const hasSession = daysSessions.length > 0;
            const isToday = isSameDay(day, new Date());
            
            return (
              <button
                key={index}
                onClick={() => onDateSelect(day)}
                className={`
                  p-2 h-10 text-sm rounded-lg border transition-colors relative
                  ${isSelected 
                    ? 'bg-blue-600 text-white border-blue-600' 
                    : isToday
                    ? 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }
                `}
              >
                {day.getDate()}
                {hasSession && (
                  <div className={`absolute bottom-0.5 right-0.5 w-1.5 h-1.5 rounded-full ${
                    isSelected ? 'bg-white' : 'bg-blue-600'
                  }`}></div>
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Selected Date Info */}
      {selectedDate && (
        <div className="border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-gray-800">{formatDate(selectedDate)}</h4>
            <Button
              size="small"
              onClick={() => onAddSession(selectedDate)}
              className="flex items-center gap-2"
            >
              <PlusIcon />
              Add Session
            </Button>
          </div>
          
          {/* Sessions for selected date */}
          <div className="space-y-3">
            {getSessionsForDate(selectedDate).map(session => (
              <div key={session.id} className="bg-gray-50 rounded-lg p-3 border">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium text-gray-800">{session.title}</h5>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                      <div className="flex items-center gap-1">
                        <TimeIcon />
                        {session.time}
                      </div>
                      <span>Duration: {session.duration}</span>
                    </div>
                  </div>
                  <button className="text-red-600 hover:text-red-700 text-sm">
                    Remove
                  </button>
                </div>
              </div>
            ))}
            
            {getSessionsForDate(selectedDate).length === 0 && (
              <p className="text-gray-500 text-sm text-center py-4">
                No sessions scheduled for this date. Click "Add Session" to create one.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Progress indicator component
const ProgressIndicator = () => (
  <div className="flex items-center gap-2 flex-1">
    {/* Step 1 - Completed */}
    <div className="flex items-center">
      <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
        <CheckIcon />
      </div>
      <div className="h-0.5 bg-blue-600 w-full flex-1 ml-1"></div>
    </div>
    
    {/* Step 2 - Current */}
    <div className="flex items-center">
      <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
      <div className="h-0.5 bg-gray-300 w-full flex-1 ml-1"></div>
    </div>
    
    {/* Remaining steps */}
    {[3, 4, 5, 6].map((step) => (
      <div key={step} className="flex items-center">
        <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
        <div className="h-0.5 bg-gray-300 w-full flex-1 ml-1"></div>
      </div>
    ))}
    
    {/* End step */}
    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
  </div>
);

// Side Panel component
const SidePanel = ({ isOpen, onClose, topic, selectedDate, onDateSelect, sessions, onAddSession }: {
  isOpen: boolean;
  onClose: () => void;
  topic: { id: string; title: string } | null;
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  sessions: Array<{ id: string; date: Date; time: string; duration: string; title: string }>;
  onAddSession: (date: Date) => void;
}) => {
  if (!isOpen || !topic) return null;
  
  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />
      
      {/* Side Panel */}
      <div className={`
        fixed top-0 right-0 h-full w-96 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Panel Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">{topic.title}</h2>
            <p className="text-sm text-gray-600">Create and manage sessions</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <CloseIcon />
          </button>
        </div>
        
        {/* Panel Content */}
        <div className="flex-1 overflow-y-auto">
          <Calendar
            selectedDate={selectedDate}
            onDateSelect={onDateSelect}
            sessions={sessions}
            onAddSession={onAddSession}
          />
        </div>
      </div>
    </>
  );
};

// Topic card component
const TopicCard = ({ 
  title = "Topic Name", 
  onClick 
}: { 
  title?: string;
  onClick?: () => void;
}) => (
  <div 
    className="bg-white border border-gray-300 rounded-lg p-4 w-[441px] cursor-pointer hover:shadow-md transition-shadow"
    onClick={onClick}
  >
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full overflow-hidden">
          <img src={placeholderImages.topicIcon} alt="Topic icon" className="w-full h-full" />
        </div>
        <span className="font-bold text-blue-600 text-sm">{title}</span>
      </div>
      
      <div className="flex rounded-full border border-gray-500 overflow-hidden">
        <button 
          className="p-2 border-r border-gray-500 hover:bg-gray-50"
          onClick={(e) => e.stopPropagation()}
        >
          <EditIcon />
        </button>
        <button 
          className="p-2 border-r border-gray-500 hover:bg-gray-50"
          onClick={(e) => e.stopPropagation()}
        >
          <FilterIcon />
        </button>
        <button 
          className="p-2 hover:bg-gray-50"
          onClick={(e) => e.stopPropagation()}
        >
          <DownIcon />
        </button>
      </div>
    </div>
    
    <div className="flex gap-6 text-sm">
      <div className="flex flex-col">
        <span className="text-gray-600">Name</span>
        <span className="text-gray-800">Lorem Ipsum</span>
      </div>
      <div className="flex flex-col">
        <span className="text-gray-600">Name</span>
        <span className="text-gray-800">Lorem Ipsum</span>
      </div>
      <div className="flex flex-col">
        <span className="text-gray-600">Name</span>
        <span className="text-gray-800">Lorem Ipsum</span>
      </div>
    </div>
  </div>
);

// Main component
export default function EventCreationBasicInfo() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<{ id: string; title: string } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [sessions, setSessions] = useState<Array<{ id: string; date: Date; time: string; duration: string; title: string }>>([]);
  
  const topics = [
    { id: '1', title: 'Topic Name 1' },
    { id: '2', title: 'Topic Name 2' },
    { id: '3', title: 'Topic Name 3' }
  ];
  
  const handleTopicClick = (topic: { id: string; title: string }) => {
    setSelectedTopic(topic);
    setIsPanelOpen(true);
  };
  
  const handleClosPanel = () => {
    setIsPanelOpen(false);
    setSelectedTopic(null);
    setSelectedDate(null);
  };
  
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };
  
  const handleAddSession = (date: Date) => {
    const newSession = {
      id: Date.now().toString(),
      date: date,
      time: '10:00 AM',
      duration: '1 hour',
      title: `${selectedTopic?.title} Session`
    };
    setSessions(prev => [...prev, newSession]);
  };
  
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      {/* Global Header */}
      <header className="bg-white h-16 flex items-center justify-between px-3 shadow-sm">
        {/* Logo */}
        <div className="w-[200px] px-1">
          <img src={placeholderImages.logo} alt="Logo" className="h-10" />
        </div>
        
        {/* Search Bar */}
        <div className="w-[483px]">
          <div className="relative">
            <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
              <SearchIcon />
            </div>
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-8 pl-8 pr-3 border border-gray-500 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        {/* Header Icons */}
        <div className="flex items-center gap-4 px-4">
          {/* Navigation icons would go here */}
          <div className="w-8 h-8 rounded-full overflow-hidden">
            <img src={placeholderImages.avatar} alt="User avatar" className="w-full h-full" />
          </div>
        </div>
      </header>
      
      {/* Global Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between pr-6">
          <div className="flex items-center">
            <div className="px-4 py-2">
              <span className="text-xl font-medium text-blue-900">Home</span>
            </div>
            
            <div className="flex">
              <div className="px-3 py-2 border-b-2 border-transparent">
                <span className="text-sm font-semibold text-blue-900">Home</span>
              </div>
              <div className="px-3 py-2 border-b-2 border-transparent">
                <span className="text-sm font-semibold text-blue-900">Event</span>
              </div>
              <div className="px-3 py-2 border-b-2 border-blue-600">
                <span className="text-sm font-semibold text-blue-600">Create Event</span>
              </div>
            </div>
          </div>
          
          <button className="p-2 rounded-full hover:bg-gray-100">
            <EditIcon />
          </button>
        </div>
      </nav>
      
      {/* Page Content */}
      <main className="flex-1 p-4">
        <div className="bg-white rounded-[20px] shadow-lg max-w-full">
          {/* Modal Header */}
          <div className="p-4 border-b border-gray-200 rounded-t-[20px]">
            <h1 className="text-xl font-medium text-blue-900 text-center">New Event</h1>
          </div>
          
          {/* Modal Body */}
          <div className="p-4 max-h-[615px] overflow-y-auto">
            {/* Banner Section */}
            <div className="bg-gradient-to-r from-yellow-200 to-orange-200 rounded-[20px] h-[134px] mb-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center opacity-30" 
                   style={{ backgroundImage: `url(${placeholderImages.bannerBg})` }}></div>
              <div className="relative p-4 flex items-center h-full">
                <div className="flex-1">
                  <h2 className="text-2xl font-medium text-blue-900 mb-1">Add Subject</h2>
                  <p className="text-sm text-blue-900 mb-4">Start by searching topics you want to add</p>
                  
                  <div className="flex gap-3 items-center">
                    <div className="flex-1 max-w-[574px]">
                      <div className="relative">
                        <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
                          <SearchIcon />
                        </div>
                        <input
                          type="text"
                          placeholder="Product Name"
                          className="w-full h-8 pl-8 pr-3 border border-gray-500 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    
                    <Button variant="outline" className="flex items-center gap-2">
                      <FilterIcon />
                      Advance Search / Bulk selection
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Added Subjects Section */}
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Added Subjects:</p>
              
              <div className="flex gap-6 overflow-x-auto pb-4">
                {topics.map(topic => (
                  <TopicCard 
                    key={topic.id}
                    title={topic.title}
                    onClick={() => handleTopicClick(topic)}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Modal Footer */}
          <div className="h-16 border-t border-gray-200 rounded-b-[20px] px-3 py-4">
            <div className="flex items-center justify-between h-full">
              <Button variant="outline">Previous</Button>
              
              <div className="flex-1 px-8">
                <ProgressIndicator />
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline">Cancel</Button>
                <Button variant="primary">Save and Next</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Side Panel */}
      <SidePanel
        isOpen={isPanelOpen}
        onClose={handleClosPanel}
        topic={selectedTopic}
        selectedDate={selectedDate}
        onDateSelect={handleDateSelect}
        sessions={sessions}
        onAddSession={handleAddSession}
      />
    </div>
  );
}
