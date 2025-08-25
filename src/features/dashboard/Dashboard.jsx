import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBriefcase, FiUpload, FiBarChart2, FiBookmark, FiUser, FiEdit, FiLinkedin, FiGithub, FiBell, FiFilter, FiCalendar, FiAward } from 'react-icons/fi';
import { Bar, Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('recommended');
  const [user, setUser] = useState({
    name: 'John Doe',
    title: 'Software Engineer | React & Node.js',
    profilePic: 'https://randomuser.me/api/portraits/men/1.jpg',
    profileCompletion: 78,
    skills: ['React', 'Node.js', 'JavaScript', 'MongoDB'],
    savedJobs: 8,
    appliedJobs: 5,
    interviews: 2,
    offers: 0,
    profileViews: 24
  });

  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      company: "TechCorp",
      location: "Remote",
      type: "Full-time",
      match: 92,
      skills: ["React", "JavaScript", "CSS"],
      salary: [90000, 120000],
      status: null,
      reason: "Based on your React, JavaScript, and CSS skills"
    },
    {
      id: 2,
      title: "UX Designer",
      company: "DesignHub",
      location: "New York, NY",
      type: "Full-time",
      match: 85,
      skills: ["Figma", "User Research", "Prototyping"],
      salary: [85000, 110000],
      status: null,
      reason: "Based on your design system experience"
    },
    {
      id: 3,
      title: "Full Stack Engineer",
      company: "WebSolutions",
      location: "San Francisco, CA",
      type: "Remote",
      match: 78,
      skills: ["Node.js", "React", "MongoDB"],
      salary: [100000, 140000],
      status: "applied",
      reason: "Matches your full-stack expertise"
    }
  ]);

  const [filters, setFilters] = useState({
    location: '',
    type: '',
    minSalary: '',
    skills: []
  });

  const [notifications, setNotifications] = useState([
    { id: 1, text: "New job matches available", read: false, time: "2h ago" },
    { id: 2, text: "TechCorp viewed your profile", read: false, time: "1d ago" },
    { id: 3, text: "Interview scheduled with DesignHub", read: true, time: "2d ago" }
  ]);

  useEffect(() => {
    if (!localStorage.getItem('authToken')) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  const handleJobAction = (jobId, action) => {
    if (action === 'save') {
      setUser({...user, savedJobs: user.savedJobs + 1});
    } else if (action === 'apply') {
      setJobs(jobs.map(job => 
        job.id === jobId ? {...job, status: 'applied'} : job
      ));
      setUser({...user, appliedJobs: user.appliedJobs + 1});
    }
  };

  const filterJobs = () => {
    return jobs.filter(job => {
      return (
        (filters.location ? job.location.includes(filters.location) : true) &&
        (filters.type ? job.type === filters.type : true) &&
        (filters.minSalary ? job.salary[0] >= filters.minSalary : true) &&
        (filters.skills.length > 0 ? 
          filters.skills.some(skill => job.skills.includes(skill)) : true)
      );
    });
  };

  const sortedJobs = () => {
    const filtered = filterJobs();
    // Add sorting logic based on user preference
    return filtered.sort((a, b) => b.match - a.match);
  };

  // Chart data
  const skillsData = {
    labels: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'CSS'],
    datasets: [{
      data: [90, 85, 80, 75, 70],
      backgroundColor: ['#4f46e5', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe']
    }]
  };

  const jobsData = {
    labels: ['Applied', 'Interview', 'Offer', 'Rejected'],
    datasets: [{
      data: [user.appliedJobs, user.interviews, user.offers, 0],
      backgroundColor: ['#4f46e5', '#10b981', '#f59e0b', '#ef4444']
    }]
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="user-profile">
            <img src={user.profilePic} alt="Profile" className="profile-pic" />
            <div>
              <h1>Welcome back, {user.name}</h1>
              <p>{user.title}</p>
            </div>
          </div>
          <div className="header-actions">
            <button className="notification-btn">
              <FiBell />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="notification-badge">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-main">
        {/* Left Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="profile-completion">
            <h3>Profile Strength</h3>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${user.profileCompletion}%` }}
              ></div>
            </div>
            <p>{user.profileCompletion}% Complete</p>
            <button className="edit-profile-btn">
              <FiEdit /> Edit Profile
            </button>
          </div>

          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <button onClick={() => navigate('/upload-resume')}>
              <FiUpload /> Upload Resume
            </button>
            <button>
              <FiLinkedin /> Connect LinkedIn
            </button>
            <button>
              <FiGithub /> Connect GitHub
            </button>
            <button>
              <FiBarChart2 /> Update Skills
            </button>
          </div>

          <div className="stats-card">
            <h3>Your Stats</h3>
            <div className="stat-item">
              <FiBriefcase />
              <span>Profile Views: {user.profileViews}</span>
            </div>
            <div className="stat-item">
              <FiBookmark />
              <span>Saved Jobs: {user.savedJobs}</span>
            </div>
            <div className="stat-item">
              <FiCalendar />
              <span>Interviews: {user.interviews}</span>
            </div>
            <div className="stat-item">
              <FiAward />
              <span>Offers: {user.offers}</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="dashboard-content">
          <div className="content-header">
            <h2>Recommended Jobs</h2>
            <div className="job-filters">
              <select 
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
              >
                <option value="">All Locations</option>
                <option value="Remote">Remote</option>
                <option value="New York">New York</option>
                <option value="San Francisco">San Francisco</option>
              </select>
              <select
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
              >
                <option value="">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
              </select>
              <select
                value={filters.minSalary}
                onChange={(e) => setFilters({...filters, minSalary: parseInt(e.target.value)})}
              >
                <option value="">Any Salary</option>
                <option value="50000">$50,000+</option>
                <option value="80000">$80,000+</option>
                <option value="100000">$100,000+</option>
              </select>
              <button className="filter-btn">
                <FiFilter /> Filter
              </button>
            </div>
          </div>

          {/* Job Listings */}
          <div className="job-listings">
            {sortedJobs().map(job => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <div>
                    <h3>{job.title}</h3>
                    <p className="company">{job.company} • {job.location}</p>
                  </div>
                  <div className="match-info">
                    <span className="match-percent">{job.match}% Match</span>
                    <p className="match-reason">{job.reason}</p>
                  </div>
                </div>
                
                <div className="job-details">
                  <div className="job-skills">
                    {job.skills.map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                  <p className="job-salary">${job.salary[0].toLocaleString()} - ${job.salary[1].toLocaleString()}</p>
                </div>

                <div className="job-actions">
                  {job.status === 'applied' ? (
                    <span className="applied-badge">✓ Applied</span>
                  ) : (
                    <button 
                      className="apply-btn"
                      onClick={() => handleJobAction(job.id, 'apply')}
                    >
                      Apply Now
                    </button>
                  )}
                  <button 
                    className="save-btn"
                    onClick={() => handleJobAction(job.id, 'save')}
                  >
                    Save
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Analytics Section */}
          <div className="analytics-section">
            <div className="analytics-card">
              <h3>Your Skills Distribution</h3>
              <div className="chart-container">
                <Pie data={skillsData} />
              </div>
            </div>
            <div className="analytics-card">
              <h3>Application Status</h3>
              <div className="chart-container">
                <Bar data={jobsData} />
              </div>
            </div>
          </div>

          {/* Learning Resources */}
          <div className="learning-section">
            <h3>Recommended Learning</h3>
            <div className="resources-grid">
              <div className="resource-card">
                <h4>Advanced React Patterns</h4>
                <p>Udemy • 12 hours</p>
                <button>Enroll Now</button>
              </div>
              <div className="resource-card">
                <h4>Node.js Best Practices</h4>
                <p>Pluralsight • 8 hours</p>
                <button>Enroll Now</button>
              </div>
              <div className="resource-card">
                <h4>System Design Interview Prep</h4>
                <p>Coursera • 20 hours</p>
                <button>Enroll Now</button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>© 2025 HireWise AI. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Us</a>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;