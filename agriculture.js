import Head from 'next/head'
import { useState } from 'react'

export default function Agriculture() {
  const [activeModule, setActiveModule] = useState('overview')

  return (
    <div>
      <Head>
        <title>Agriculture Module - Nexora</title>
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
      <div style={{background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)', color: 'white', padding: '4rem 2rem', textAlign: 'center'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          <div style={{fontSize: '4rem', marginBottom: '1rem'}}>🌾</div>
          <h1 style={{fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem'}}>Agriculture Module</h1>
          <p style={{fontSize: '1.3rem', marginBottom: '2rem', fontStyle: 'italic'}}>"From Soil to Market - Smart Farming Made Simple"</p>
        </div>
      </div>

      {/* Sub-module Navigation */}
      <div style={{background: 'white', padding: '1rem 0', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'}}>
          <button 
            onClick={() => setActiveModule('overview')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'overview' ? '#4CAF50' : 'transparent', color: activeModule === 'overview' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveModule('hardware')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'hardware' ? '#4CAF50' : 'transparent', color: activeModule === 'hardware' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Smart Machine
          </button>
          <button 
            onClick={() => setActiveModule('software')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'software' ? '#4CAF50' : 'transparent', color: activeModule === 'software' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Mobile App
          </button>
          <button 
            onClick={() => setActiveModule('market')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'market' ? '#4CAF50' : 'transparent', color: activeModule === 'market' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Market Access
          </button>
          <button 
            onClick={() => setActiveModule('finance')}
            style={{padding: '0.8rem 1.5rem', border: 'none', background: activeModule === 'finance' ? '#4CAF50' : 'transparent', color: activeModule === 'finance' ? 'white' : '#333', borderRadius: '25px', cursor: 'pointer', fontWeight: '500'}}
          >
            Finance Support
          </button>
        </div>
      </div>

      {/* Content based on active module */}
      <div style={{padding: '4rem 2rem', background: '#f8f9fa', minHeight: '60vh'}}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          
          {activeModule === 'overview' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Complete Agriculture Solution</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🚜</div>
                  <h3>Smart Machine</h3>
                  <p style={{color: '#666'}}>Automated farming operations</p>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📱</div>
                  <h3>Mobile Control</h3>
                  <p style={{color: '#666'}}>Real-time monitoring & control</p>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📊</div>
                  <h3>Market Connect</h3>
                  <p style={{color: '#666'}}>Direct buyer connections</p>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center'}}>
                  <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💰</div>
                  <h3>Finance Support</h3>
                  <p style={{color: '#666'}}>Loans & insurance access</p>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'hardware' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Smart Farm Machine</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#4CAF50', marginBottom: '1rem'}}>Machine Operations</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Seed Sowing:</strong> Precision planting with GPS guidance
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Irrigation:</strong> Sensor-based water delivery
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Spraying:</strong> Targeted pesticide application
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Harvesting:</strong> Automated crop collection
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#2196F3', marginBottom: '1rem'}}>IoT Sensors</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Soil Monitoring:</strong> Moisture, pH, nutrients
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Weather Station:</strong> Temperature, humidity, rainfall
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Crop Health:</strong> Disease detection cameras
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>GPS Tracking:</strong> Field mapping and navigation
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'software' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Nexora Farm App</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#9C27B0', marginBottom: '1rem'}}>Dashboard Features</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Live Monitoring:</strong> Real-time field data
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Machine Control:</strong> Start/stop operations remotely
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Weather Alerts:</strong> Rain, storm warnings
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Task Scheduling:</strong> Automated operation planning
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#FF9800', marginBottom: '1rem'}}>AI Features</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Disease Detection:</strong> AI-powered crop analysis
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Yield Prediction:</strong> Harvest forecasting
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Optimal Timing:</strong> Best planting/harvesting dates
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Resource Optimization:</strong> Water, fertilizer usage
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'market' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Direct Market Access</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#FF5722', marginBottom: '1rem'}}>Buyer Connection</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Direct Sales:</strong> Connect with buyers directly
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Price Discovery:</strong> Real-time market rates
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Quality Verification:</strong> Digital certificates
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Logistics Support:</strong> Transportation arrangement
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#795548', marginBottom: '1rem'}}>Supply Chain</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Cold Storage:</strong> Post-harvest preservation
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Processing Units:</strong> Value addition facilities
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Export Support:</strong> International market access
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Traceability:</strong> Farm-to-fork tracking
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeModule === 'finance' && (
            <div>
              <h2 style={{fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#333'}}>Financial Support</h2>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#3F51B5', marginBottom: '1rem'}}>Loan Services</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Equipment Loans:</strong> Machine purchase financing
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Crop Loans:</strong> Seasonal working capital
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Quick Approval:</strong> Digital documentation
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Low Interest:</strong> Government subsidized rates
                  </div>
                </div>
                <div style={{background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}}>
                  <h3 style={{color: '#E91E63', marginBottom: '1rem'}}>Insurance Coverage</h3>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Crop Insurance:</strong> Weather & pest protection
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Equipment Insurance:</strong> Machine damage coverage
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Digital Claims:</strong> Satellite-based assessment
                  </div>
                  <div style={{marginBottom: '1rem'}}>
                    <strong>Fast Settlement:</strong> Quick claim processing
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