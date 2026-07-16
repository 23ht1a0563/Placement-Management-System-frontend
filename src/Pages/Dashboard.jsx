import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Dashboard() {
  const [studentName, setStudentName] = useState('')
  const [rollNo, setRollNo] = useState('')
  const [branch, setBranch] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [role, setRole] = useState('')
  const [packageLPA, setPackageLPA] = useState('')
  const navigate = useNavigate()

  const handleLogout = () => {
    alert("Logged out successfully")
    navigate('/')
  }

  const handleAddDetails = () => {
    if(studentName === '' || rollNo === '' || branch === '') {
      alert("Please fill Student Details first bangaram")
      return
    }
    alert(`Student: ${studentName}\nCompany: ${companyName}\nRole: ${role} added!`)
    setCompanyName('')
    setRole('')
    setPackageLPA('')
  }

  return (
    <div style={{padding: '30px', background: '#0f172a', minHeight: '100vh', color: 'white'}}>
      
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h1 style={{color: '#60a5fa'}}>Placement Dashboard</h1>
        <button 
          onClick={handleLogout}
          style={{padding: '10px 20px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold'}}
        >
          Logout
        </button>
      </div>

      <hr style={{borderColor: '#334155', margin: '20px 0'}} />

      <h2 style={{color: '#22c55e'}}>1. Student Details</h2>
      <input type="text" placeholder="Enter Student Name" value={studentName} onChange={(e)=>setStudentName(e.target.value)} style={{padding: '10px', width: '300px', margin: '10px', background: '#334155', color: 'white', border: '1px solid #475569', borderRadius: '5px'}}/>
      <input type="text" placeholder="Enter Roll No" value={rollNo} onChange={(e)=>setRollNo(e.target.value)} style={{padding: '10px', width: '300px', margin: '10px', background: '#334155', color: 'white', border: '1px solid #475569', borderRadius: '5px'}}/>
      <input type="text" placeholder="Enter Branch" value={branch} onChange={(e)=>setBranch(e.target.value)} style={{padding: '10px', width: '300px', margin: '10px', background: '#334155', color: 'white', border: '1px solid #475569', borderRadius: '5px'}}/>

      <hr style={{borderColor: '#334155', margin: '20px 0'}} />

      <h2 style={{color: '#22c55e'}}>2. Add Company Details</h2>
      <input type="text" placeholder="Enter Company Name" value={companyName} onChange={(e)=>setCompanyName(e.target.value)} style={{padding: '10px', width: '300px', margin: '10px', background: '#334155', color: 'white', border: '1px solid #475569', borderRadius: '5px'}}/>
      <input type="text" placeholder="Enter Role" value={role} onChange={(e)=>setRole(e.target.value)} style={{padding: '10px', width: '300px', margin: '10px', background: '#334155', color: 'white', border: '1px solid #475569', borderRadius: '5px'}}/>
      <input type="number" placeholder="Enter Package in LPA" value={packageLPA} onChange={(e)=>setPackageLPA(e.target.value)} style={{padding: '10px', width: '300px', margin: '10px', background: '#334155', color: 'white', border: '1px solid #475569', borderRadius: '5px'}}/>
      <br/>
      <button onClick={handleAddDetails} style={{padding: '12px 25px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', margin: '10px'}}>
        Add Details
      </button>

      <hr style={{borderColor: '#334155', margin: '20px 0'}} />

      <h2 style={{color: '#facc15'}}>3. Course Registration</h2>
      <div style={{marginTop: '10px'}}>
        <Link to="/register-course">
          <button style={{padding: '12px 25px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '5px', marginRight: '15px', fontWeight: 'bold'}}>
            Register New Course
          </button>
        </Link>
        <Link to="/my-courses">
          <button style={{padding: '12px 25px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold'}}>
            View My Courses
          </button>
        </Link>
      </div>

    </div>
  )
}
export default Dashboard