import Head from 'next/head'
import { useState } from 'react'

export default function Education() {
  const [activeModule, setActiveModule] = useState('overview')

  return (
    <div>
      <Head>
        <title>Education Module - Nexora</title>
      </Head>

      {/* Navigation */}
      <div style={{background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', color: 'white', padding: '1rem'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto'}}>
          <div style={{fontSize: '1.5rem', fontWeight: 'bold'}}>Nexora</div>
          <div style={{display: 'flex', gap: '2rem', alignItems: 'center'}}>
            <a href="/" style={{color: 'white', textDecoration: 'none', opacity: '0.9'}}>Home</a>
            <a href="/dashboard" style={{color: 'white', textDecoration: 'none', opacity: '0.9'}}>Dashboard</a>
            <a href="/profile" style={{color: 'white', textDecoration: 'none', opacity: '0.9'}}>Profile</a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div style={{background: 'linear-gradient(135deg, #673AB7 0%, #512DA8 100%)', color: 'white', padding: '4rem 2rem', textAlign: 'center'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          <div style={{fontSize: '4rem', marginBottom: '1rem'}}>🎓</div>
          <h1 style={{fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem'}}>Education Module</h1>
          <p style={{fontSize: '1.3rem', marginBottom: '2rem', fontStyle: 'italic'}}>"Empowering Skills, Verifying Knowledge, Building Careers"</p>
        </div>
      </div>

      {/* Sub-module Navigation */}
      <div style={{background: 'white', padding: '1rem 0', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'}}>
          <button 
            onClick={() => setActiveModule('overview')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'overview' ? '#673AB7' : 'transparent', color: activeModule === 'overview' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveModule('verification')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'verification' ? '#673AB7' : 'transparent', color: activeModule === 'verification' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Skill Verification
          </button>
          <button 
            onClick={() => setActiveModule('learning')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'learning' ? '#673AB7' : 'transparent', color: activeModule === 'learning' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Digital Learning
          </button>
          <button 
            onClick={() => setActiveModule('career')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'career' ? '#673AB7' : 'transparent', color: activeModule === 'career' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Career Guidance
          </button>
          <button 
            onClick={() => setActiveModule('scholarships')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'scholarships' ? '#673AB7' : 'transparent', color: activeModule === 'scholarships' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Scholarships
          </button>
        </div>
      </div>

      {/* Content based on active module */}
      <div style={{padding: '4rem 2rem', background: '#f8f9fa', minHeight: '60vh'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          
          {activeModule === 'overview' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Complete Education Solution</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🔐</div>
                  <h3>Blockchain Certificates</h3>
                  <p style={{color: '#666'}}>Tamper-proof skill verification</p>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📚</div>
                  <h3>Online Courses</h3>
                  <p style={{color: '#666'}}>Interactive learning platform</p>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🎯</div>
                  <h3>Career Support</h3>
                  <p style={{color: '#666'}}>AI-powered job matching</p>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💰</div>
                  <h3>Financial Aid</h3>
                  <p style={{color: '#666'}}>Scholarship & loan support</p>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'verification' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Blockchain Skill Verification</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#673AB7', marginBottom: '1rem'}}>Digital Certificates</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Blockchain Security:</strong> Tamper-proof credentials
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Instant Verification:</strong> QR code scanning
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Global Recognition:</strong> International standards
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Skill Portfolio:</strong> Comprehensive skill mapping
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#E91E63', marginBottom: '1rem'}}>Employer Benefits</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Quick Hiring:</strong> Pre-verified candidates
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Skill Matching:</strong> AI-powered recommendations
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Cost Reduction:</strong> No verification overhead
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Quality Assurance:</strong> Standardized assessments
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'learning' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Digital Learning Platform</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#FF9800', marginBottom: '1rem'}}>Course Library</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Technical Skills:</strong> Programming, data science
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Soft Skills:</strong> Communication, leadership
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Industry Specific:</strong> Agriculture, healthcare
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Certification Prep:</strong> Government exams
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#4CAF50', marginBottom: '1rem'}}>Learning Features</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Interactive Content:</strong> Videos, simulations
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Offline Access:</strong> Download for rural areas
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Progress Tracking:</strong> Personal analytics
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Peer Learning:</strong> Community forums
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'career' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>AI-Powered Career Guidance</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#2196F3', marginBottom: '1rem'}}>Career Matching</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Skill Assessment:</strong> AI-powered evaluation
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Job Recommendations:</strong> Personalized suggestions
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Industry Trends:</strong> Future job market analysis
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Salary Insights:</strong> Market rate information
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#FF5722', marginBottom: '1rem'}}>Mentorship</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Industry Mentors:</strong> Expert guidance
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>1-on-1 Sessions:</strong> Personalized advice
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Mock Interviews:</strong> Practice sessions
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Resume Building:</strong> Professional templates
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'scholarships' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Financial Aid & Scholarships</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#9C27B0', marginBottom: '1rem'}}>Scholarship Portal</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Government Schemes:</strong> Central & state programs
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Private Foundations:</strong> Corporate scholarships
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Merit Based:</strong> Academic excellence rewards
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Need Based:</strong> Financial assistance
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#795548', marginBottom: '1rem'}}>Loan Services</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Education Loans:</strong> Low interest financing
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Quick Approval:</strong> Digital documentation
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Flexible Repayment:</strong> Income-based plans
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Career Counseling:</strong> ROI guidance
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}