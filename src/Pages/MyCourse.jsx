import { Link } from 'react-router-dom'

function MyCourses() {
  const dummyCourses = ["React.js", "Python", "Data Science"]

  return (
    <div style={{padding: '30px', textAlign: 'center', background: '#0f172a', minHeight: '100vh', color: 'white'}}>
      <h2 style={{color: '#60a5fa'}}>My Registered Courses</h2>
      
      <ul style={{listStyle: 'none', padding: 0}}>
        {dummyCourses.map((c, i) => (
          <li key={i} style={{background: '#334155', padding: '12px', margin: '10px auto', width: '300px', borderRadius: '5px'}}>{c}</li>
        ))}
      </ul>
      
      <Link to="/dashboard">
        <button style={{marginTop: '15px', padding: '10px 20px', background: '#475569', color: 'white', border: 'none', borderRadius: '5px'}}>
          Back to Dashboard
        </button>
      </Link>
    </div>
  )
}
export default MyCourses