# Interview Scheduling & Video Tools System

## 🎯 **Overview**

The Interview System provides comprehensive interview management capabilities for both recruiters and job seekers, including scheduling, video conferencing, and interview tracking. This system streamlines the hiring process by integrating scheduling tools with built-in video calling functionality.

## 🚀 **Features**

### **1. Interview Scheduler**
- **Recruiter Access**: Only recruiters can schedule interviews
- **Candidate Selection**: Choose from applied candidates
- **Job Position Selection**: Select specific job positions
- **Flexible Scheduling**: Date, time, and duration selection
- **Interview Types**: Video call, phone call, or on-site
- **Location Management**: Address input for on-site interviews
- **Notes & Instructions**: Add detailed notes for candidates

### **2. Interview Dashboard**
- **Role-Based Access**: Different views for recruiters and candidates
- **Status Tracking**: Scheduled, completed, cancelled, rescheduled
- **Search & Filter**: Find interviews by status or search terms
- **Interview Management**: View details, update status, delete interviews
- **Responsive Design**: Works on all device sizes

### **3. Video Call Integration**
- **WebRTC Technology**: Modern, secure video calling
- **Media Controls**: Toggle video/audio on/off
- **Screen Sharing**: Share screen during technical discussions
- **Call Management**: Start, connect, and end calls
- **Interview Info Panel**: Display interview details during calls

## 🏗️ **Architecture**

### **Components Structure**
```
frontend/src/components/Interview/
├── InterviewScheduler.jsx    # Interview scheduling form
├── InterviewDashboard.jsx    # Interview management dashboard
├── VideoCall.jsx            # Video calling interface
├── InterviewScheduler.css   # Scheduler styles
├── InterviewDashboard.css   # Dashboard styles
└── VideoCall.css           # Video call styles
```

### **Routes**
- `/interview-scheduler` - Schedule new interviews (Recruiters only)
- `/interview-dashboard` - View and manage interviews (All users)
- `/video-call/:interviewId` - Join video interview

### **Navigation**
- **Recruiters**: Schedule Interview + Interviews
- **Job Seekers**: Interviews only
- **All Users**: Access to interview dashboard

## 💻 **Technical Implementation**

### **Frontend Technologies**
- **React 18**: Modern React with hooks
- **React Router**: Navigation and routing
- **WebRTC**: Video calling and media handling
- **Local Storage**: Data persistence (replace with backend API)
- **Responsive CSS**: Mobile-first design approach

### **State Management**
- **React Hooks**: useState, useEffect, useContext
- **Context API**: User authentication and authorization
- **Local State**: Component-specific state management

### **Media Handling**
- **getUserMedia**: Camera and microphone access
- **getDisplayMedia**: Screen sharing capability
- **RTCPeerConnection**: WebRTC peer connection
- **Media Streams**: Audio/video stream management

## 🔐 **Access Control**

### **Interview Scheduler**
- **Role**: Recruiter only
- **Purpose**: Create and schedule interviews
- **Access**: `/interview-scheduler`

### **Interview Dashboard**
- **Role**: All authenticated users
- **Purpose**: View and manage interviews
- **Access**: `/interview-dashboard`

### **Video Call**
- **Role**: Interview participants
- **Purpose**: Conduct video interviews
- **Access**: `/video-call/:interviewId`

## 📱 **User Experience**

### **Recruiter Workflow**
1. **Navigate** to Schedule Interview
2. **Select** candidate and job position
3. **Choose** interview date, time, and duration
4. **Set** interview type (video/phone/onsite)
5. **Add** notes and instructions
6. **Schedule** interview
7. **Manage** interviews from dashboard
8. **Conduct** video interviews

### **Job Seeker Workflow**
1. **View** scheduled interviews in dashboard
2. **Check** interview details and notes
3. **Join** video interviews at scheduled time
4. **Participate** in video calls
5. **Track** interview status

## 🎨 **UI/UX Features**

### **Responsive Design**
- **Desktop**: Full-featured interface
- **Tablet**: Optimized layout
- **Mobile**: Touch-friendly controls

### **Visual Elements**
- **Status Badges**: Color-coded interview status
- **Type Icons**: Visual interview type indicators
- **Progress Indicators**: Loading states and spinners
- **Toast Notifications**: User feedback and alerts

### **Accessibility**
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: ARIA labels and descriptions
- **High Contrast**: Clear visual hierarchy
- **Responsive Text**: Readable on all devices

## 🔧 **Configuration**

### **Environment Setup**
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### **Browser Requirements**
- **Chrome**: 80+ (WebRTC support)
- **Firefox**: 75+ (WebRTC support)
- **Safari**: 13+ (WebRTC support)
- **Edge**: 80+ (WebRTC support)

### **Media Permissions**
- **Camera**: Required for video calls
- **Microphone**: Required for audio calls
- **Screen Share**: Optional for presentations

## 📊 **Data Structure**

### **Interview Object**
```javascript
{
  id: Number,
  candidateId: Number,
  jobId: Number,
  recruiterId: Number,
  date: String, // YYYY-MM-DD
  time: String, // HH:MM
  duration: Number, // minutes
  type: String, // 'video', 'phone', 'onsite'
  location: String, // for onsite interviews
  notes: String,
  status: String, // 'scheduled', 'completed', 'cancelled', 'rescheduled'
  createdAt: String // ISO date string
}
```

### **Candidate Object**
```javascript
{
  id: Number,
  name: String,
  email: String,
  phone: String,
  appliedJobs: Array<Number>
}
```

### **Job Object**
```javascript
{
  id: Number,
  title: String,
  company: String,
  location: String
}
```

## 🚀 **Future Enhancements**

### **Backend Integration**
- **API Endpoints**: RESTful interview management
- **Database**: Persistent interview storage
- **Authentication**: Secure user management
- **Real-time**: WebSocket notifications

### **Advanced Features**
- **Calendar Integration**: Google Calendar, Outlook
- **Email Notifications**: Automated reminders
- **Interview Templates**: Predefined interview structures
- **Recording**: Interview recording with consent
- **Analytics**: Interview performance metrics

### **Video Enhancements**
- **Multiple Participants**: Group interviews
- **Recording**: Call recording capability
- **Chat**: Text chat during calls
- **Whiteboard**: Collaborative drawing tools
- **File Sharing**: Document sharing during calls

## 🐛 **Troubleshooting**

### **Common Issues**

#### **Camera/Microphone Not Working**
- Check browser permissions
- Ensure devices are connected
- Try refreshing the page
- Check browser console for errors

#### **Video Call Not Connecting**
- Verify internet connection
- Check WebRTC support
- Ensure both parties are online
- Check browser console for errors

#### **Screen Sharing Issues**
- Use HTTPS (required for screen sharing)
- Check browser permissions
- Try different browsers
- Ensure screen sharing is supported

### **Debug Information**
- **Browser Console**: Check for JavaScript errors
- **Network Tab**: Monitor API calls
- **Media Devices**: Verify device access
- **WebRTC Stats**: Connection information

## 📚 **API Reference**

### **Local Storage Keys**
- `interviews`: Array of interview objects
- `resumeData`: Resume builder data

### **WebRTC Events**
- `onicecandidate`: ICE candidate handling
- `ontrack`: Remote stream handling
- `onconnectionstatechange`: Connection state

### **Media Stream Methods**
- `getUserMedia()`: Camera/microphone access
- `getDisplayMedia()`: Screen sharing
- `addTrack()`: Add media to peer connection

## 🤝 **Contributing**

### **Development Setup**
1. Fork the repository
2. Create feature branch
3. Implement changes
4. Add tests
5. Submit pull request

### **Code Standards**
- **ESLint**: JavaScript linting
- **Prettier**: Code formatting
- **React Hooks**: Modern React patterns
- **Responsive Design**: Mobile-first approach

## 📄 **License**

This project is part of the CareerBridge Job Portal system. All rights reserved.

## 🆘 **Support**

For technical support or questions:
- **Email**: contact@CareerBridge.com
- **Phone**: +91 8460977304
- **Location**: Mota Varachha, Surat

---

**Built with ❤️ for CareerBridge**
