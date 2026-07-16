import { useState, useEffect } from "react";
import axios from "axios";

export default function RegisterCourse() {
  const [showForm, setShowForm] = useState(false);
  const [courses, setCourses] = useState([]); // backend nundi data vastundi
  const [newCourse, setNewCourse] = useState({ name: "", company: "", rollno: "" });

  // Page load ayyagane backend nundi data teesuku ravadam
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:5000/register");
    setCourses(res.data);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/register", newCourse);
    alert("Registered Successfully ✅");
    setShowForm(false);
    setNewCourse({ name: "", company: "", rollno: "" });
    fetchCourses(); // table refresh
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Student Course Registration</h2>
        
        <button 
          onClick={() => setShowForm(true)} 
          className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        >
          + Add Course
        </button>

        {/* FORM */}
        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-4">
            <input 
              type="text" 
              placeholder="Student Name" 
              value={newCourse.name}
              onChange={(e) => setNewCourse({...newCourse, name: e.target.value})}
              className="border p-2 mr-2"
              required
            />
            <input 
              type="text" 
              placeholder="Roll No" 
              value={newCourse.rollno}
              onChange={(e) => setNewCourse({...newCourse, rollno: e.target.value})}
              className="border p-2 mr-2"
              required
            />
            <input 
              type="text" 
              placeholder="Course Name" 
              value={newCourse.company}
              onChange={(e) => setNewCourse({...newCourse, company: e.target.value})}
              className="border p-2 mr-2"
              required
            />
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Submit</button>
          </form>
        )}

        {/* TABLE */}
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">Name</th>
              <th className="p-2">Roll No</th>
              <th className="p-2">Course</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c._id} className="border-t">
                <td className="p-2">{c.name}</td>
                <td className="p-2">{c.rollno}</td>
                <td className="p-2">{c.company}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}