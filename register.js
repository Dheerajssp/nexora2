import Head from 'next/head'
import { useState } from 'react'

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: ''
  })
  const [showOTP, setShowOTP] = useState(false)
  const [otp, setOTP] = useState(['', '', '', '', '', ''])

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowOTP(true)
    alert('Demo OTP: 123456')
  }

  const handleOTPChange = (index, value) => {
    if (value.length <= 1) {
      const newOTP = [...otp]
      newOTP[index] = value
      setOTP(newOTP)
      
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`)
        if (nextInput) nextInput.focus()
      }
    }
  }

  const verifyOTP = () => {
    const otpValue = otp.join('')
    if (otpValue === '123456') {
      alert('Registration Successful! Redirecting to login...')
      window.location.href = '/login'
    } else {
      alert('Invalid OTP. Try: 123456')
    }
  }

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem'}}>
      <Head>
        <title>Register - Nexora</title>
      </Head>

      <div style={{maxWidth: '400px', width: '100%'}}>
        <div style={{background: 'white', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', padding: '3rem'}}>
          {!showOTP ? (
            <>
              <div style={{textAlign: 'center', marginBottom: '2rem'}}>
                <h2 style={{fontSize: '2rem', fontWeight: 'bold', color: '#1e3c72', marginBottom: '0.5rem'}}>Create Account</h2>
                <p style={{color: '#666'}}>Join Nexora and access all modules</p>
              </div>

              <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Full Name</label>
                  <input
                    type="text"
                    required
                    style={{width: '100%', padding: '0.8rem 1rem', border: '2px solid #e1e5e9', borderRadius: '8px', fontSize: '1rem'}}
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    style={{width: '100%', padding: '0.8rem 1rem', border: '2px solid #e1e5e9', borderRadius: '8px', fontSize: '1rem'}}
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Email Address</label>
                  <input
                    type="email"
                    required
                    style={{width: '100%', padding: '0.8rem 1rem', border: '2px solid #e1e5e9', borderRadius: '8px', fontSize: '1rem'}}
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: '500'}}>Password</label>
                  <input
                    type="password"
                    required
                    style={{width: '100%', padding: '0.8rem 1rem', border: '2px solid #e1e5e9', borderRadius: '8px', fontSize: '1rem'}}
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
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
                    marginBottom: '1.5rem'
                  }}
                >
                  Send OTP
                </button>

                <div style={{textAlign: 'center'}}>
                  <span style={{color: '#666'}}>Already have an account? </span>
                  <a href="/login" style={{color: '#1e3c72', textDecoration: 'none'}}>Sign In</a>
                </div>
              </form>
            </>
          ) : (
            <>
              <div style={{textAlign: 'center', marginBottom: '2rem'}}>
                <h3 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#1e3c72', marginBottom: '0.5rem'}}>Verify OTP</h3>
                <p style={{color: '#666'}}>Enter the 6-digit code sent to your phone</p>
              </div>

              <div>
                <div style={{display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem'}}>
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      maxLength="1"
                      style={{
                        width: '3rem',
                        height: '3rem',
                        textAlign: 'center',
                        fontSize: '1.2rem',
                        fontWeight: 'bold',
                        border: '2px solid #e1e5e9',
                        borderRadius: '8px'
                      }}
                      value={digit}
                      onChange={(e) => handleOTPChange(index, e.target.value)}
                    />
                  ))}
                </div>

                <button
                  onClick={verifyOTP}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
                    color: 'white',
                    padding: '1rem',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Verify & Register
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}