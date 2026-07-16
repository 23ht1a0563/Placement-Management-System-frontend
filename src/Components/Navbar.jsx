import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Page load ayinappudu login status check
  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn");
    setIsLoggedIn(loginStatus === "true");
  }, []);

  // KINDHA PIN CHESINA CODE: LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    sessionStorage.clear();
    setIsLoggedIn(false);
    alert("Logged out successfully");
    navigate("/login");
  }

  return (
    // PIN LO UNNA CODE: NAVBAR WITH STYLING
    <nav style={{background: '#112240', padding: '15px', display: 'flex', gap: '20px', alignItems: 'center'}}>
      <Link to="/home" style={LinkStyle}>Home</Link>
      <Link to="/dashboard" style={LinkStyle}>Dashboard</Link>
      <Link to="/students" style={LinkStyle}>Students</Link>
      <Link to="/register" style={LinkStyle}>Register Course</Link>
      
      {/* CONDITIONAL: Login ayite Logout Button, lekapothe Login Link */}
      <div style={{marginLeft: 'auto'}}>
        {isLoggedIn ? (
          <button onClick={handleLogout} style={{background: 'red', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'}}>
            Logout
          </button>
        ) : (
          <Link to="/login" style={LinkStyle}>Login</Link>
        )}
      </div>
    </nav>
  )
}

// PIN LO UNNA CODE: LINK STYLE
const LinkStyle = {color: '#64ffda', textDecoration: 'none', fontWeight: 'bold'}