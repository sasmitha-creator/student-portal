import './App.css'


import { useState } from 'react'


function Navbar() {
  return (
    <nav style={{ padding: '15px 25px', backgroundColor: '#1e3a8a', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ margin: 0 }}>Student Portal</h2>
      <div>
        <a href="#home" style={{ color: '#fff', marginRight: '20px', textDecoration: 'none' }}>Home</a>
        <a href="#register" style={{ color: '#fff', marginRight: '20px', textDecoration: 'none' }}>Register</a>
        <a href="#contact" style={{ color: '#fff', textDecoration: 'none' }}>Contact</a>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer id="contact" style={{ padding: '15px', backgroundColor: '#f1f5f9', textAlign: 'center', marginTop: '40px', borderTop: '1px solid #cbd5e1' }}>
      <p style={{ margin: 0, color: '#475569' }}>© 2026 Student Registration Portal | All Rights Reserved</p>
    </footer>
  )
}

function Student() {
  const [name, setName] = useState('')
  const [rollNo, setRollNo] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('Computer Science')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <Navbar />

      <main id="home" style={{ maxWidth: '450px', margin: '40px auto', padding: '25px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h2 style={{ textAlign: 'center', color: '#1e3a8a' }}>Student Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label>Student Name:</label><br />
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Enter full name" style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }} />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>Register / Roll Number:</label><br />
            <input type="text" value={rollNo} onChange={(e) => setRollNo(e.target.value)} required placeholder="Eg: 24CS101" style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }} />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>Email ID:</label><br />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="student@example.com" style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }} />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label>Department:</label><br />
            <select value={department} onChange={(e) => setDepartment(e.target.value)} style={{ width: '100%', padding: '8px', marginTop: '5px' }}>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
            </select>
          </div>

          <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}>
            Register Student
          </button>
        </form>

        {submitted && (
          <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '5px' }}>
            <strong>Registration Successful!</strong>
            <p style={{ margin: '5px 0 0' }}>Name: {name} ({rollNo}) - {department}</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default function App() {
  return <Student />
}