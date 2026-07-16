import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Home from "./Pages/Home";
import Dashboard from "./Pages/Dashboard";
import Students from "./Pages/Students";
import NotFound from "./Pages/NotFound";
import StudentDetails from "./Pages/StudentDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} /> {/* First page Login */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Login tarvatha ee pages lo Navbar kanipisthundi */}
        <Route path="/home" element={<><Navbar /><Home /></>} />
        <Route path="/dashboard" element={<><Navbar /><Dashboard /></>} />
        <Route path="/students" element={<><Navbar /><Students /></>} />
        <Route path="*" element={<NotFound />} />
        <Route path="/student/:id" element={<><Navbar /><StudentDetails /></>} />
        </Routes>
    </BrowserRouter>
  );
}
export default App;