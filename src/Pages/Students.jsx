import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../Components/Card";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("dark");
  const [form, setForm] = useState({name: "", branch: "", year: "", email: ""}); // ADD/EDIT FORM
  const [editingId, setEditingId] = useState(null); // EDIT MODE
  const navigate = useNavigate();

  const bgColor = theme === "dark"? "#0a192f" : "#f0f0f0";
  const textColor = theme === "dark"? "white" : "black";
  const cardBg = theme === "dark"? "#112240" : "#ffffff";

  // 1. DATA LOAD - LocalStorage first, lekunte API
  useEffect(() => {
    const savedStudents = localStorage.getItem("studentsData");
    if(savedStudents){
      setStudents(JSON.parse(savedStudents)); // OLD DATA - LocalStorage nunchi
      setLoading(false);
    } else {
      fetchStudents(); // NEW DATA - API nunchi
    }
  }, []);

  // 2. DATA SAVE - students change ayinappude LocalStorage update
  useEffect(() => {
    if(students.length > 0){
      localStorage.setItem("studentsData", JSON.stringify(students)); // CRUD tarvatha save
    }
  }, [students]);

  // API CALL
  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if(!res.ok) throw new Error("Failed to fetch students data");

      const apiData = await res.json();

      // API DATA + OLD DETAILS KALIPI
      const formattedData = apiData.slice(0,4).map((user, index) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        branch: index % 2 === 0? "CSE" : "ECE",
        year: index < 2? 2026 : 2025,
        college: index % 2 === 0? "JNTU Hyderabad" : "VIT Vellore",
        skills: index % 2 === 0? "Java, React, SQL" : "Python, ML, C",
        phone: user.phone,
        address: user.address.city
      }));
      setStudents(formattedData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 3. ADD + EDIT FUNCTION
  const handleSubmit = (e) => {
    e.preventDefault();
    if(editingId){ // EDIT
      setStudents(students.map(s => s.id === editingId? {...s,...form} : s));
      setEditingId(null);
      alert("Student Updated Successfully");
    } else { // ADD
      const newStudent = {...form, id: Date.now(), college: "New College", skills: "N/A", phone: "N/A", address: "N/A"};
      setStudents([...students, newStudent]);
      alert("Student Added Successfully");
    }
    setForm({name: "", branch: "", year: "", email: ""}); // Form clear
  }

  const handleEdit = (student) => {
    setForm({name: student.name, branch: student.branch, year: student.year, email: student.email});
    setEditingId(student.id);
    window.scrollTo({top: 0, behavior: 'smooth'}); // Form daggaraki velladaniki
  }

  // 4. DELETE FUNCTION
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this student?");
    if(confirmDelete){
      setStudents(students.filter((student) => student.id!== id));
      alert("Student Deleted Successfully");
    }
  }

  // BONUS: Search Filter
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.branch.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );

  // BONUS: Theme Toggle
  const toggleTheme = () => {
    const newTheme = theme === "dark"? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme); // Theme kuda persist
  }

  // Theme load on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if(savedTheme) setTheme(savedTheme);
  }, []);

  if(loading) return <h2 style={{textAlign: 'center', color: textColor, padding: '50px', background: bgColor, minHeight: '100vh'}}>Loading Students...</h2>
  if(error) return <h2 style={{textAlign: 'center', color: 'red', padding: '50px', background: bgColor, minHeight: '100vh'}}>Error: {error}</h2>

  return (
    <div style={{padding: '20px', background: bgColor, minHeight: '100vh', color: textColor}}>

      {/* Header with Theme Toggle */}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap'}}>
        <h2 style={{color: '#64ffda'}}>Registered Students</h2>
        <button onClick={toggleTheme} style={{padding: '8px 15px', background: '#64ffda', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'}}>
          {theme === "dark"? "🌙 Dark" : "☀️ Light"} Mode
        </button>
      </div>

      {/* Dashboard Statistics Cards */}
      <div style={{display: 'flex', gap: '15px', margin: '20px 0', flexWrap: 'wrap'}}>
        <Card style={{background: cardBg}}><h4>Total Students</h4><h2 style={{color: '#64ffda'}}>{students.length}</h2></Card>
        <Card style={{background: cardBg}}><h4>CSE Students</h4><h2 style={{color: '#64ffda'}}>{students.filter(s => s.branch === "CSE").length}</h2></Card>
        <Card style={{background: cardBg}}><h4>2026 Batch</h4><h2 style={{color: '#64ffda'}}>{students.filter(s => s.year == 2026).length}</h2></Card>
      </div>

      {/* ADD / EDIT FORM */}
      <form onSubmit={handleSubmit} style={{margin: '20px 0', padding: '20px', background: cardBg, borderRadius: '10px', border: '1px solid #64ffda'}}>
        <h3 style={{color: '#64ffda', marginBottom: '15px'}}>{editingId? "✏️ Edit Student" : "➕ Add New Student"}</h3>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px'}}>
          <input placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} style={inputStyle} required/>
          <input placeholder="Branch" value={form.branch} onChange={(e)=>setForm({...form, branch: e.target.value})} style={inputStyle} required/>
          <input placeholder="Year" type="number" value={form.year} onChange={(e)=>setForm({...form, year: e.target.value})} style={inputStyle} required/>
          <input placeholder="Email" type="email" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} style={inputStyle} required/>
        </div>
        <button type="submit" style={{...btnStyle, marginTop: '15px'}}>{editingId? "Update Student" : "Add Student"}</button>
        {editingId && <button type="button" onClick={()=>{setEditingId(null); setForm({name: "", branch: "", year: "", email: ""})}} style={{...btnStyle, background: 'gray', marginLeft: '10px'}}>Cancel</button>}
      </form>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by Name, Branch or Email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{width: '100%', padding: '12px', marginBottom: '20px', background: cardBg, color: textColor, border: '1px solid #64ffda', borderRadius: '5px', outline: 'none'}}
      />

      {/* Cards View */}
      <h3 style={{color: '#64ffda'}}>Cards View</h3>
      <div style={{display: 'flex', gap: '15px', flexWrap: 'wrap'}}>
        {filteredStudents.map((student) => (
          <Card key={student.id} style={{background: cardBg, width: '280px'}}>
            <h4 style={{color: '#64ffda'}}>{student.name}</h4>
            <p><b>Branch:</b> {student.branch}</p>
            <p><b>Year:</b> {student.year}</p>
            <p><b>Email:</b> {student.email}</p>
            <div style={{display: 'flex', gap: '5px', marginTop: '10px'}}>
              <button onClick={() => navigate(`/student/${student.id}`)} style={btnStyle}>View</button>
              <button onClick={() => handleEdit(student)} style={{...btnStyle, background: 'orange'}}>Edit</button>
              <button onClick={() => handleDelete(student.id)} style={{...btnStyle, background: 'red'}}>Delete</button>
            </div>
          </Card>
        ))}
      </div>

      {/* Table View */}
      <h3 style={{marginTop: '30px', color: '#64ffda'}}>Table View</h3>
      <div style={{overflowX: 'auto'}}>
        <table style={{width: '100%', borderCollapse: 'collapse', background: cardBg}}>
          <thead><tr style={{background: '#112240'}}>
            <th style={thStyle}>ID</th><th style={thStyle}>Name</th><th style={thStyle}>Branch</th>
            <th style={thStyle}>Year</th><th style={thStyle}>Email</th><th style={thStyle}>Action</th>
          </tr></thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td style={tdStyle}>{student.id}</td>
                <td style={tdStyle}>{student.name}</td>
                <td style={tdStyle}>{student.branch}</td>
                <td style={tdStyle}>{student.year}</td>
                <td style={tdStyle}>{student.email}</td>
                <td style={tdStyle}>
                  <button onClick={() => navigate(`/student/${student.id}`)} style={{...btnStyle, padding: '5px 10px'}}>View</button>
                  <button onClick={() => handleEdit(student)} style={{...btnStyle, background: 'orange', padding: '5px 10px'}}>Edit</button>
                  <button onClick={() => handleDelete(student.id)} style={{...btnStyle, background: 'red', padding: '5px 10px'}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const inputStyle = {padding: '10px', background: '#0a192f', color: 'white', border: '1px solid #64ffda', borderRadius: '5px', outline: 'none'}
const btnStyle = {background: '#64ffda', color: '#0a192f', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'}
const thStyle = {border: '1px solid #64ffda', padding: '12px', color: 'white', textAlign: 'left'}
const tdStyle = {border: '1px solid #64ffda', padding: '12px'}