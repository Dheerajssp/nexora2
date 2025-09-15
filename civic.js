import Head from 'next/head'
import { useState } from 'react'

export default function Civic() {
  const [activeModule, setActiveModule] = useState('overview')

  return (
    <div>
      <Head>
        <title>Civic Services Module - Nexora</title>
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
      <div style={{background: 'linear-gradient(135deg, #FF5722 0%, #E64A19 100%)', color: 'white', padding: '4rem 2rem', textAlign: 'center'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          <div style={{fontSize: '4rem', marginBottom: '1rem'}}>🏛️</div>
          <h1 style={{fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem'}}>Civic Services Module</h1>
          <p style={{fontSize: '1.3rem', marginBottom: '2rem', fontStyle: 'italic'}}>"Transparent Governance, Faster Solutions, Citizen Empowerment"</p>
        </div>
      </div>

      {/* Sub-module Navigation */}
      <div style={{background: 'white', padding: '1rem 0', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'}}>
          <button 
            onClick={() => setActiveModule('overview')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'overview' ? '#FF5722' : 'transparent', color: activeModule === 'overview' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveModule('grievance')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'grievance' ? '#FF5722' : 'transparent', color: activeModule === 'grievance' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Grievance Portal
          </button>
          <button 
            onClick={() => setActiveModule('emergency')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'emergency' ? '#FF5722' : 'transparent', color: activeModule === 'emergency' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Emergency Services
          </button>
          <button 
            onClick={() => setActiveModule('documents')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'documents' ? '#FF5722' : 'transparent', color: activeModule === 'documents' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Document Services
          </button>
          <button 
            onClick={() => setActiveModule('participation')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'participation' ? '#FF5722' : 'transparent', color: activeModule === 'participation' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Citizen Participation
          </button>
        </div>
      </div>

      {/* Content based on active module */}
      <div style={{padding: '4rem 2rem', background: '#f8f9fa', minHeight: '60vh'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          
          {activeModule === 'overview' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Digital Governance Solutions</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📝</div>
                  <h3>Complaint Portal</h3>
                  <p style={{color: '#666'}}>Online grievance management</p>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🚨</div>
                  <h3>Emergency SOS</h3>
                  <p style={{color: '#666'}}>Instant emergency response</p>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📄</div>
                  <h3>Digital Documents</h3>
                  <p style={{color: '#666'}}>Online certificate services</p>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🗳️</div>
                  <h3>Public Participation</h3>
                  <p style={{color: '#666'}}>Community engagement platform</p>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'grievance' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Online Grievance Portal</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#FF5722', marginBottom: '1rem'}}>Filing System</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Category Selection:</strong> Water, roads, electricity
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Photo Upload:</strong> Visual evidence support
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>GPS Location:</strong> Automatic location tagging
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Priority Setting:</strong> Urgent issue marking
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#9C27B0', marginBottom: '1rem'}}>Tracking System</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Real-time Status:</strong> Live complaint tracking
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>SMS Updates:</strong> Progress notifications
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Timeline View:</strong> Action history display
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Feedback System:</strong> Resolution rating
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'emergency' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Emergency Response System</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#F44336', marginBottom: '1rem'}}>SOS Features</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>One-Touch SOS:</strong> Instant emergency call
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Auto Location:</strong> GPS coordinates sharing
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Emergency Contacts:</strong> Family notification
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Voice Recording:</strong> Automatic audio capture
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#2196F3', marginBottom: '1rem'}}>Alert System</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Disaster Warnings:</strong> Weather alerts
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Safety Updates:</strong> Area-specific notifications
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Evacuation Routes:</strong> Emergency directions
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Medical Emergency:</strong> Ambulance tracking
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'documents' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Digital Document Services</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#4CAF50', marginBottom: '1rem'}}>Certificate Services</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Birth Certificate:</strong> Online application
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Income Certificate:</strong> Digital processing
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Caste Certificate:</strong> Verification system
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Domicile Certificate:</strong> Residence proof
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#FF9800', marginBottom: '1rem'}}>Verification</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>QR Code Verification:</strong> Instant authenticity check
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Digital Signatures:</strong> Secure authentication
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Document Wallet:</strong> Cloud storage
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Sharing System:</strong> Secure document sharing
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'participation' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Citizen Participation Platform</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#673AB7', marginBottom: '1rem'}}>Public Consultation</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Policy Feedback:</strong> Citizen input on new policies
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Town Hall Meetings:</strong> Virtual participation
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Surveys & Polls:</strong> Community opinion gathering
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Budget Transparency:</strong> Public spending visibility
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#E91E63', marginBottom: '1rem'}}>Community Features</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Local Forums:</strong> Neighborhood discussions
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Event Notifications:</strong> Community updates
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Volunteer Opportunities:</strong> Civic engagement
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Progress Reports:</strong> Government accountability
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