import React from "react";
import "./HomePage.css";

const HomePage = () => {
  return (
    <div className="home-container">
      {/* Header with Weather */}
      <header className="app-header">
        <div className="weather-info">
          <span className="temperature">2°C</span>
          <span className="weather-condition">Mostly cloudy</span>
        </div>
        <div className="app-info">
          <span className="time">24:47</span>
          <span className="date">12-08-2023</span>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <h1 className="gradient-text">HireWise AI</h1>
          <p className="hero-description">
            Revolutionizing career growth through AI-powered matching that connects your unique 
            <span className="highlight"> skills</span>, <span className="highlight">experience</span>, 
            and <span className="highlight">aspirations</span> with ideal opportunities.
          </p>
          <div className="search-container">
            <input type="text" placeholder="Search jobs, companies..." className="search-input" />
            <button className="search-btn">Search</button>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <h2>Why Choose <span className="highlight">HireWise AI</span></h2>
          
          <div className="features-grid">
            <FeatureCard 
              title="Precision Matching" 
              description="Our advanced AI analyzes 50+ professional attributes to deliver matches with 92% accuracy. We evaluate technical skills, soft skills, cultural fit, and growth potential."
              color="#6366F1"
              icon="🎯"
            />
            <FeatureCard 
              title="Market Insights" 
              description="Real-time analytics on salary benchmarks, skill demand trends, and company cultures. Our data covers 10,000+ companies across 50 industries."
              color="#10B981"
              icon="📊"
            />
            <FeatureCard 
              title="Career Growth" 
              description="Personalized roadmaps with skill gap analysis and learning recommendations. We track 500+ career paths to show your optimal progression."
              color="#F59E0B"
              icon="🚀"
            />
          </div>
        </section>

        {/* Value Proposition */}
        <section className="value-section">
          <div className="value-card">
            <h3>For Job Seekers</h3>
            <ul>
              <li>AI-curated job matches</li>
              <li>Personalized skill development</li>
              <li>Salary negotiation insights</li>
              <li>Interview preparation tools</li>
            </ul>
          </div>
          <div className="value-card">
            <h3>For Employers</h3>
            <ul>
              <li>Precision candidate matching</li>
              <li>Skill gap analysis</li>
              <li>Diversity analytics</li>
              <li>Retention predictions</li>
            </ul>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <span className="brand">HireWise AI</span>
          <span className="copyright">© 2025 All rights reserved</span>
          <span className="location">BAG</span>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ title, description, color, icon }) => (
  <div className="feature-card" style={{ "--accent-color": color }}>
    <div className="card-icon" style={{ backgroundColor: color + "20" }}>
      <span style={{ color }}>{icon}</span>
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

export default HomePage;