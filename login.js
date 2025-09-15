import Head from 'next/head'
import { useState } from 'react'

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.email && formData.password) {
      alert('Login Successful! Redirecting to dashboard...')
      window.location.href = '/dashboard'
    }
  }

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem'}}>
      <Head>
        <title>Login - Nexora</title>
      </Head>

      <div style={{maxWidth: '400px', width: '100%'}}>
        <div style={{background: 'white', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', padding: '3rem'}}>
          <div style={{textAlign: 'center', marginBottom: '2rem'}}>
            <h2 style={{fontSize: '2rem', fontWeight: 'bold', color: '#1e3c72', marginBottom: '0.5rem'}}>Welcome Back</h2>
            <p style={{color: '#666'}}>Sign in to your Nexora account</p>
          </div>

          <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
            <div>
              <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>
                Email or Phone Number
              </label>
              <input
                type="text"
                required
                style={{width: '100%', padding: '0.8rem 1rem', border: '2px solid #e1e5e9', borderRadius: '8px', fontSize: '1rem', transition: 'border-color 0.3s ease'}}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                onFocus={(e) => e.target.style.borderColor = '#1e3c72'}
                onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
              />
            </div>

            <div>
              <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>
                Password
              </label>
              <input
                type="password"
                required
                style={{width: '100%', padding: '0.8rem 1rem', border: '2px solid #e1e5e9', borderRadius: '8px', fontSize: '1rem', transition: 'border-color 0.3s ease'}}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                onFocus={(e) => e.target.style.borderColor = '#1e3c72'}
                onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
                color: 'white',
                padding: '1rem',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'transform 0.3s ease',
                marginBottom: '1.5rem'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Sign In
            </button>

            <div style={{textAlign: 'center', color: '#666'}}>
              <a href="#" style={{color: '#1e3c72', textDecoration: 'none', margin: '0 1rem'}}>Forgot Password?</a>
              <span>|</span>
              <a href="/register" style={{color: '#1e3c72', textDecoration: 'none', margin: '0 1rem'}}>Create Account</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}