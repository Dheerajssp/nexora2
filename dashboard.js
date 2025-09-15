import Head from 'next/head'
import { useState } from 'react'

export default function Dashboard() {
  const [showSettingsMenu, setShowSettingsMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      alert('Logged out successfully')
      window.location.href = '/'
    }
  }

  return (
    <div>
      <Head>
        <title>Dashboard - Nexora</title>
      </Head>

      {/* Navigation with Settings */}
      <div style={{background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', color: 'white', padding: '1rem', position: 'relative'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto'}}>
          <div style={{fontSize: '1.5rem', fontWeight: 'bold'}}>Nexora</div>
          
          <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
            <a href="/" style={{color: 'white', textDecoration: 'none', opacity: '0.9'}}>Home</a>
            
            {/* Notifications */}
            <div style={{position: 'relative'}}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                style={{background: 'transparent', border: 'none', color: 'white', fontSize: '1.2rem', cursor: 'pointer', position: 'relative'}}
              >
                🔔
                <span style={{position: 'absolute', top: '-5px', right: '-5px', background: '#ff4444', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>5</span>
              </button>
              
              {showNotifications && (
                <div style={{position: 'absolute', top: '100%', right: '0', background: 'white', color: '#333', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', padding: '1rem', minWidth: '250px', zIndex: 1000, marginTop: '0.5rem'}}>
                  <h4 style={{marginBottom: '0.5rem', fontSize: '0.9rem'}}>Notifications</h4>
                  <div style={{fontSize: '0.8rem', padding: '0.5rem 0', borderBottom: '1px solid #eee'}}>New agriculture update available</div>
                  <div style={{fontSize: '0.8rem', padding: '0.5rem 0', borderBottom: '1px solid #eee'}}>Profile completion reminder</div>
                  <div style={{fontSize: '0.8rem', padding: '0.5rem 0'}}>System maintenance scheduled</div>
                </div>
              )}
            </div>

            {/* Profile Settings Dropdown */}
            <div style={{position: 'relative'}}>
              <button 
                onClick={() => setShowSettingsMenu(!showSettingsMenu)}
                style={{background: 'transparent', border: 'none', color: 'white', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem'}}
              >
                <div style={{width: '32px', height: '32px', borderRadius: '50%', background: '#4CAF50', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem'}}>
                  👤
                </div>
                <span style={{fontSize: '0.8rem'}}>⚙️</span>
              </button>
              
              {showSettingsMenu && (
                <div style={{position: 'absolute', top: '100%', right: '0', background: 'white', color: '#333', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', padding: '0.5rem 0', minWidth: '200px', zIndex: 1000, marginTop: '0.5rem'}}>
                  <a href="/profile" style={{display: 'block', padding: '0.8rem 1rem', textDecoration: 'none', color: '#333', fontSize: '0.9rem', borderBottom: '1px solid #f0f0f0'}}>
                    👤 Profile Settings
                  </a>
                  <div onClick={() => alert('Language: English, Hindi, Marathi')} style={{display: 'block', padding: '0.8rem 1rem', cursor: 'pointer', fontSize: '0.9rem', borderBottom: '1px solid #f0f0f0'}}>
                    🌐 Language (English)
                  </div>
                  <div onClick={() => alert('Notifications: Enabled')} style={{display: 'block', padding: '0.8rem 1rem', cursor: 'pointer', fontSize: '0.9rem', borderBottom: '1px solid #f0f0f0'}}>
                    🔔 Notifications
                  </div>
                  <div onClick={() => alert('Theme: Light Mode')} style={{display: 'block', padding: '0.8rem 1rem', cursor: 'pointer', fontSize: '0.9rem', borderBottom: '1px solid #f0f0f0'}}>
                    🎨 Theme Settings
                  </div>
                  <div onClick={() => alert('Help & Support')} style={{display: 'block', padding: '0.8rem 1rem', cursor: 'pointer', fontSize: '0.9rem', borderBottom: '1px solid #f0f0f0'}}>
                    ❓ Help & Support
                  </div>
                  <div onClick={() => alert('Privacy Settings')} style={{display: 'block', padding: '0.8rem 1rem', cursor: 'pointer', fontSize: '0.9rem', borderBottom: '1px solid #f0f0f0'}}>
                    🔒 Privacy Settings
                  </div>
                  <div onClick={handleLogout} style={{display: 'block', padding: '0.8rem 1rem', cursor: 'pointer', fontSize: '0.9rem', color: '#dc3545'}}>
                    🚪 Logout
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Rest of dashboard content remains same */}
      <div style={{background: '#f8f9fa', minHeight: '100vh', padding: '2rem'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          
          {/* Welcome Header */}
          <div style={{marginBottom: '2rem'}}>
            <h1 style={{fontSize: '2.5rem', fontWeight: 'bold', color: '#333', marginBottom: '0.5rem'}}>Welcome to Nexora Dashboard</h1>
            <p style={{color: '#666', fontSize: '1.1rem'}}>Access your modules and manage your account</p>
          </div>

          {/* Quick Settings Panel */}
          <div style={{background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', marginBottom: '2rem'}}>
            <h3 style={{marginBottom: '1rem', color: '#333'}}>Quick Settings</h3>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem'}}>
              <div onClick={() => alert('Language Settings')} style={{padding: '1rem', border: '1px solid #e0e0e0', borderRadius: '8px', cursor: 'pointer', textAlign: 'center'}}>
                <div style={{fontSize: '1.5rem', marginBottom: '0.5rem'}}>🌐</div>
                <div style={{fontSize: '0.9rem', color: '#666'}}>Language: English</div>
              </div>
              <div onClick={() => alert('Theme Settings')} style={{padding: '1rem', border: '1px solid #e0e0e0', borderRadius: '8px', cursor: 'pointer', textAlign: 'center'}}>
                <div style={{fontSize: '1.5rem', marginBottom: '0.5rem'}}>🎨</div>
                <div style={{fontSize: '0.9rem', color: '#666'}}>Theme: Light</div>
              </div>
              <div onClick={() => alert('Notification Settings')} style={{padding: '1rem', border: '1px solid #e0e0e0', borderRadius: '8px', cursor: 'pointer', textAlign: 'center'}}>
                <div style={{fontSize: '1.5rem', marginBottom: '0.5rem'}}>🔔</div>
                <div style={{fontSize: '0.9rem', color: '#666'}}>Notifications: On</div>
              </div>
              <div onClick={() => window.location.href = '/profile'} style={{padding: '1rem', border: '1px solid #e0e0e0', borderRadius: '8px', cursor: 'pointer', textAlign: 'center'}}>
                <div style={{fontSize: '1.5rem', marginBottom: '0.5rem'}}>👤</div>
                <div style={{fontSize: '0.9rem', color: '#666'}}>Edit Profile</div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem'}}>
            <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
              <h3 style={{color: '#666', marginBottom: '1rem', fontSize: '1.1rem'}}>Active Modules</h3>
              <div style={{fontSize: '2.5rem', fontWeight: 'bold', color: '#1e3c72', marginBottom: '0.5rem'}}>3</div>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Agriculture, Education, Civic</p>
            </div>
            
            <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
              <h3 style={{color: '#666', marginBottom: '1rem', fontSize: '1.1rem'}}>Profile Status</h3>
              <div style={{fontSize: '2.5rem', fontWeight: 'bold', color: '#4CAF50', marginBottom: '0.5rem'}}>85%</div>
              <p style={{color: '#666', fontSize: '0.9rem'}}>Complete your profile</p>
            </div>
            
            <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
              <h3 style={{color: '#666', marginBottom: '1rem', fontSize: '1.1rem'}}>Notifications</h3>
              <div style={{fontSize: '2.5rem', fontWeight: 'bold', color: '#ff9800', marginBottom: '0.5rem'}}>5</div>
              <p style={{color: '#666', fontSize: '0.9rem'}}>New updates available</p>
            </div>
          </div>

          {/* Module Access Cards */}
          <div style={{marginBottom: '2rem'}}>
            <h2 style={{fontSize: '2rem', fontWeight: 'bold', color: '#333', marginBottom: '2rem'}}>Your Modules</h2>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
              
              {/* Agriculture Module */}
              <a href="/agriculture" style={{textDecoration: 'none'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '2px solid #4CAF50', cursor: 'pointer', transition: 'transform 0.3s ease', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🌾</div>
                  <h3 style={{fontSize: '1.3rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem'}}>Agriculture</h3>
                  <p style={{color: '#666', marginBottom: '1.5rem'}}>Manage your farm operations</p>
                  <div style={{background: '#4CAF50', color: 'white', padding: '0.8rem', borderRadius: '8px', fontWeight: '600'}}>
                    Access Module
                  </div>
                </div>
              </a>

              {/* Education Module */}
              <a href="/education" style={{textDecoration: 'none'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '2px solid #4CAF50', cursor: 'pointer', transition: 'transform 0.3s ease', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🎓</div>
                  <h3 style={{fontSize: '1.3rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem'}}>Education</h3>
                  <p style={{color: '#666', marginBottom: '1.5rem'}}>Track your learning progress</p>
                  <div style={{background: '#4CAF50', color: 'white', padding: '0.8rem', borderRadius: '8px', fontWeight: '600'}}>
                    Access Module
                  </div>
                </div>
              </a>

              {/* Civic Services Module */}
              <a href="/civic" style={{textDecoration: 'none'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '2px solid #4CAF50', cursor: 'pointer', transition: 'transform 0.3s ease', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🏛️</div>
                  <h3 style={{fontSize: '1.3rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem'}}>Civic Services</h3>
                  <p style={{color: '#666', marginBottom: '1.5rem'}}>File complaints and track status</p>
                  <div style={{background: '#4CAF50', color: 'white', padding: '0.8rem', borderRadius: '8px', fontWeight: '600'}}>
                    Access Module
                  </div>
                </div>
              </a>

              {/* Future Modules */}
              <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '2px solid #ddd', opacity: '0.6', textAlign: 'center'}}>
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💼</div>
                <h3 style={{fontSize: '1.3rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem'}}>Business</h3>
                <p style={{color: '#666', marginBottom: '1.5rem'}}>Coming in Phase 2</p>
                <div style={{background: '#ccc', color: 'white', padding: '0.8rem', borderRadius: '8px', fontWeight: '600'}}>
                  Coming Soon
                </div>
              </div>

              <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '2px solid #ddd', opacity: '0.6', textAlign: 'center'}}>
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🏥</div>
                <h3 style={{fontSize: '1.3rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem'}}>Healthcare</h3>
                <p style={{color: '#666', marginBottom: '1.5rem'}}>Coming in Phase 2</p>
                <div style={{background: '#ccc', color: 'white', padding: '0.8rem', borderRadius: '8px', fontWeight: '600'}}>
                  Coming Soon
                </div>
              </div>

              <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '2px solid #ddd', opacity: '0.6', textAlign: 'center'}}>
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💰</div>
                <h3 style={{fontSize: '1.3rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem'}}>Finance</h3>
                <p style={{color: '#666', marginBottom: '1.5rem'}}>Coming in Phase 2</p>
                <div style={{background: '#ccc', color: 'white', padding: '0.8rem', borderRadius: '8px', fontWeight: '600'}}>
                  Coming Soon
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Click outside to close menus */}
      {(showSettingsMenu || showNotifications) && (
        <div 
          style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999}} 
          onClick={() => {
            setShowSettingsMenu(false)
            setShowNotifications(false)
          }}
        />
      )}
    </div>
  )
}