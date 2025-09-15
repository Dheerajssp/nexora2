import Head from 'next/head'
import { useState, useEffect } from 'react'

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    const userSession = localStorage.getItem('nexora_user_session')
    if (userSession) {
      setIsLoggedIn(true)
    }
  }, [])

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('nexora_user_session')
      setIsLoggedIn(false)
      alert('Logged out successfully')
    }
  }

  return (
    <div>
      <Head>
        <title>Nexora - Integrated SuperApp for India</title>
      </Head>

      {/* Header with conditional navigation */}
      <div style={{background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', color: 'white', padding: '1rem'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto'}}>
          <div style={{fontSize: '1.5rem', fontWeight: 'bold'}}>Nexora</div>
          <div style={{display: 'flex', gap: '2rem', alignItems: 'center'}}>
            {isLoggedIn ? (
              // Logged in navigation
              <>
                <a href="/dashboard" style={{color: 'white', textDecoration: 'none', opacity: '0.9'}}>Dashboard</a>
                <a href="/profile" style={{color: 'white', textDecoration: 'none', opacity: '0.9'}}>Profile</a>
                <button 
                  onClick={handleLogout}
                  style={{background: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '25px', cursor: 'pointer'}}
                >
                  Logout
                </button>
              </>
            ) : (
              // Not logged in navigation
              <>
                <a href="#modules" style={{color: 'white', textDecoration: 'none', opacity: '0.9'}}>Modules</a>
                <a href="/login" style={{background: '#4CAF50', padding: '0.5rem 1rem', borderRadius: '25px', color: 'white', textDecoration: 'none'}}>Login</a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Rest of the homepage content remains same */}
      {/* Hero */}
      <div style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '6rem 2rem', textAlign: 'center'}}>
        <h1 style={{fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem'}}>
          Nexora - Integrated SuperApp for India
        </h1>
        <p style={{fontSize: '1.2rem', marginBottom: '2rem'}}>
          Empowering Education, Agriculture, Business & Civic Services
        </p>
        <div style={{background: 'rgba(255,255,255,0.2)', padding: '1rem 2rem', borderRadius: '25px', display: 'inline-block'}}>
          Phase 1: Agriculture • Education • Civic Services
        </div>
      </div>

      {/* Modules section remains same... */}
      <div style={{background: '#f8f9fa', padding: '4rem 2rem'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem', color: '#333'}}>Our Solutions</h2>
          
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem'}}>
            
            {/* Agriculture - Clickable */}
            <a href="/agriculture" style={{textDecoration: 'none', color: 'inherit'}}>
              <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', border: '2px solid #4CAF50', cursor: 'pointer', transition: 'transform 0.3s ease'}} 
                   onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                   onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🌾</div>
                <h3>Agriculture</h3>
                <p>Smart farming with IoT sensors</p>
                <span style={{background: '#4CAF50', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.8rem'}}>Phase 1 - Active</span>
              </div>
            </a>

            {/* Education - Clickable */}
            <a href="/education" style={{textDecoration: 'none', color: 'inherit'}}>
              <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', border: '2px solid #4CAF50', cursor: 'pointer', transition: 'transform 0.3s ease'}} 
                   onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                   onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🎓</div>
                <h3>Education</h3>
                <p>Skill verification platform</p>
                <span style={{background: '#4CAF50', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.8rem'}}>Phase 1 - Active</span>
              </div>
            </a>
            
            {/* Civic Services - Clickable */}
            <a href="/civic" style={{textDecoration: 'none', color: 'inherit'}}>
              <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', border: '2px solid #4CAF50', cursor: 'pointer', transition: 'transform 0.3s ease'}} 
                   onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                   onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🏛️</div>
                <h3>Civic Services</h3>
                <p>Grievance redressal</p>
                <span style={{background: '#4CAF50', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.8rem'}}>Phase 1 - Active</span>
              </div>
            </a>

            {/* Future Modules - Not Clickable */}
            <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', border: '2px solid #ddd', opacity: '0.7'}}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💼</div>
              <h3>Business</h3>
              <p>Secure marketplace and payment solutions</p>
              <span style={{background: '#ffa726', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.8rem'}}>Coming Soon</span>
            </div>
            
            <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', border: '2px solid #ddd', opacity: '0.7'}}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🏥</div>
              <h3>Healthcare</h3>
              <p>Telemedicine and health record management</p>
              <span style={{background: '#ffa726', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.8rem'}}>Coming Soon</span>
            </div>
            
            <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', border: '2px solid #ddd', opacity: '0.7'}}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💰</div>
              <h3>Finance</h3>
              <p>Digital banking and financial inclusion</p>
              <span style={{background: '#ffa726', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '15px', fontSize: '0.8rem'}}>Coming Soon</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}