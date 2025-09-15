import Head from 'next/head'
import { useState } from 'react'

export default function Profile() {
  const [activeTab, setActiveTab] = useState('personal')
  const [profilePhoto, setProfilePhoto] = useState('https://via.placeholder.com/150')

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setProfilePhoto(e.target.result)
        alert('Profile photo updated successfully!')
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div>
      <Head>
        <title>Profile - Nexora</title>
      </Head>

      {/* Navigation */}
      <div style={{background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', color: 'white', padding: '1rem'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto'}}>
          <div style={{fontSize: '1.5rem', fontWeight: 'bold'}}>Nexora</div>
          <div style={{display: 'flex', gap: '2rem', alignItems: 'center'}}>
            <a href="/" style={{color: 'white', textDecoration: 'none', opacity: '0.9'}}>Home</a>
            <a href="/dashboard" style={{color: 'white', textDecoration: 'none', opacity: '0.9'}}>Dashboard</a>
            <button 
              onClick={() => {if(confirm('Logout?')) window.location.href = '/'}}
              style={{background: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '25px', cursor: 'pointer'}}
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div style={{background: '#f8f9fa', minHeight: '100vh', padding: '2rem'}}>
        <div style={{maxWidth: '800px', margin: '0 auto'}}>
          
          {/* Profile Header */}
          <div style={{background: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem'}}>
            <div style={{position: 'relative'}}>
              <img 
                src={profilePhoto} 
                alt="Profile" 
                style={{width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #4CAF50'}}
              />
              <input 
                type="file" 
                accept="image/*" 
                onChange={handlePhotoUpload}
                style={{display: 'none'}} 
                id="photoUpload"
              />
              <button 
                onClick={() => document.getElementById('photoUpload').click()}
                style={{position: 'absolute', bottom: '0', right: '0', background: '#4CAF50', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.8rem', cursor: 'pointer'}}
              >
                Change Photo
              </button>
            </div>
            <div>
              <h1 style={{color: '#1e3c72', marginBottom: '0.5rem', fontSize: '2rem'}}>John Doe</h1>
              <p style={{color: '#666', marginBottom: '0.5rem'}}>john.doe@example.com</p>
              <span style={{background: '#4CAF50', color: 'white', padding: '0.3rem 1rem', borderRadius: '15px', fontSize: '0.8rem'}}>Active Member</span>
            </div>
          </div>

          {/* Profile Tabs */}
          <div style={{background: 'white', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', overflow: 'hidden'}}>
            <div style={{display: 'flex', borderBottom: '1px solid #eee'}}>
              <button 
                onClick={() => setActiveTab('personal')}
                style={{flex: 1, padding: '1rem', border: 'none', background: activeTab === 'personal' ? '#1e3c72' : 'white', color: activeTab === 'personal' ? 'white' : '#333', cursor: 'pointer'}}
              >
                Personal Info
              </button>
              <button 
                onClick={() => setActiveTab('security')}
                style={{flex: 1, padding: '1rem', border: 'none', background: activeTab === 'security' ? '#1e3c72' : 'white', color: activeTab === 'security' ? 'white' : '#333', cursor: 'pointer'}}
              >
                Security
              </button>
              <button 
                onClick={() => setActiveTab('preferences')}
                style={{flex: 1, padding: '1rem', border: 'none', background: activeTab === 'preferences' ? '#1e3c72' : 'white', color: activeTab === 'preferences' ? 'white' : '#333', cursor: 'pointer'}}
              >
                Preferences
              </button>
            </div>

            <div style={{padding: '2rem'}}>
              {activeTab === 'personal' && (
                <div>
                  <h3 style={{color: '#1e3c72', marginBottom: '2rem'}}>Personal Information</h3>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem'}}>
                    <div>
                      <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>First Name</label>
                      <input type="text" defaultValue="John" style={{width: '100%', padding: '0.8rem', border: '2px solid #e1e5e9', borderRadius: '8px'}} />
                    </div>
                    <div>
                      <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Last Name</label>
                      <input type="text" defaultValue="Doe" style={{width: '100%', padding: '0.8rem', border: '2px solid #e1e5e9', borderRadius: '8px'}} />
                    </div>
                  </div>
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Email</label>
                    <input type="email" defaultValue="john.doe@example.com" style={{width: '100%', padding: '0.8rem', border: '2px solid #e1e5e9', borderRadius: '8px'}} />
                  </div>
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Phone</label>
                    <input type="tel" defaultValue="+91 98765 43210" style={{width: '100%', padding: '0.8rem', border: '2px solid #e1e5e9', borderRadius: '8px'}} />
                  </div>
                  <button 
                    onClick={() => alert('Profile updated successfully!')}
                    style={{background: 'linear-gradient(135deg, #1e3c72, #2a5298)', color: 'white', padding: '1rem 2rem', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer'}}
                  >
                    Save Changes
                  </button>
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h3 style={{color: '#1e3c72', marginBottom: '2rem'}}>Security Settings</h3>
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Current Password</label>
                    <input type="password" style={{width: '100%', padding: '0.8rem', border: '2px solid #e1e5e9', borderRadius: '8px'}} />
                  </div>
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>New Password</label>
                    <input type="password" style={{width: '100%', padding: '0.8rem', border: '2px solid #e1e5e9', borderRadius: '8px'}} />
                  </div>
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Confirm Password</label>
                    <input type="password" style={{width: '100%', padding: '0.8rem', border: '2px solid #e1e5e9', borderRadius: '8px'}} />
                  </div>
                  <button 
                    onClick={() => alert('Password updated successfully!')}
                    style={{background: 'linear-gradient(135deg, #1e3c72, #2a5298)', color: 'white', padding: '1rem 2rem', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer'}}
                  >
                    Update Password
                  </button>
                </div>
              )}

              {activeTab === 'preferences' && (
                <div>
                  <h3 style={{color: '#1e3c72', marginBottom: '2rem'}}>App Preferences</h3>
                  <div style={{marginBottom: '1.5rem'}}>
                    <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Language</label>
                    <select style={{width: '100%', padding: '0.8rem', border: '2px solid #e1e5e9', borderRadius: '8px'}}>
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Marathi</option>
                    </select>
                  </div>
                  <div style={{marginBottom: '2rem'}}>
                    <h4 style={{marginBottom: '1rem'}}>Notifications</h4>
                    <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem'}}>
                      <input type="checkbox" defaultChecked />
                      <span>Email notifications</span>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem'}}>
                      <input type="checkbox" defaultChecked />
                      <span>SMS notifications</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => alert('Preferences saved!')}
                    style={{background: 'linear-gradient(135deg, #1e3c72, #2a5298)', color: 'white', padding: '1rem 2rem', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer'}}
                  >
                    Save Preferences
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}