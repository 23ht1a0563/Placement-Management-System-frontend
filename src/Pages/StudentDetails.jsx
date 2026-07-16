import { useParams, useNavigate } from "react-router-dom"; // 1. useParams import

export default function StudentDetails() {
  const { id } = useParams(); // 2. URL nunchi id theeskovadam
  const navigate = useNavigate();

  // Dummy data - manam Students.jsx lo unna data ni ikkada kuda pettali
  const students = [
    {id: 1, name: "Ravi Kumar", branch: "CSE", year: 2026, email: "ravi@gmail.com", college: "JNTU", skills: "Java, React"},
    {id: 2, name: "Priya Sharma", branch: "ECE", year: 2025, email: "priya@gmail.com", college: "VIT", skills: "Python, ML"},
    {id: 3, name: "Amit Singh", branch: "CSE", year: 2026, email: "amit@gmail.com", college: "SRM", skills: "C++, SQL"},
  ];

  // id tho student ni find cheyadam
  const student = students.find(s => s.id === parseInt(id));

  // Student dorakakapothe
  if(!student) {
    return <h2 style={{textAlign: 'center', padding: '50px', color: 'white'}}>Student Not Found</h2>
  }

  return (
    <div style={{padding: '30px', background: '#0a192f', minHeight: '100vh', color: 'white'}}>
      <button onClick={() => navigate("/students")} style={{marginBottom: '20px', padding: '8px 15px', background: '#64ffda', border: 'none', borderRadius: '5px', cursor: 'pointer'}}>
        ← Back to Students
      </button>

      <div style={{background: '#112240', padding: '30px', borderRadius: '10px', maxWidth: '600px', margin: 'auto', border: '1px solid #64ffda'}}>
        <h2 style={{color: '#64ffda', textAlign: 'center'}}>Student Details</h2>
        <hr style={{borderColor: '#64ffda'}}/>
        
        <p><b>ID:</b> {student.id}</p>
        <p><b>Full Name:</b> {student.name}</p>
        <p><b>Email:</b> {student.email}</p>
        <p><b>Branch:</b> {student.branch}</p>
        <p><b>Graduation Year:</b> {student.year}</p>
        <p><b>College:</b> {student.college}</p>
        <p><b>Skills:</b> {student.skills}</p>
      </div>
    </div>
  )
}