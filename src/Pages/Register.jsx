import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // 1. useNavigate import

export default function Register() {
  const navigate = useNavigate(); // 2. navigate hook

  // 1. STATE MANAGEMENT - useState for all 14 fields
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    gender: "",
    dob: "",
    collegeName: "",
    branch: "",
    graduationYear: "",
    skills: "",
    resume: null,
    terms: false
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // 2. TWO WAY BINDING - onChange Event Handling
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setForm({
    ...form,
      [name]: type === "checkbox"? checked : type === "file"? files[0] : value
    });
  };

  // 3. FORM VALIDATION FUNCTION
  const validate = () => {
    let newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const mobileRegex = /^[0-9]{10}$/;

    if(!form.fullName.trim()) newErrors.fullName = "Full Name is required";
    if(!form.email.trim()) newErrors.email = "Email is required";
    else if(!emailRegex.test(form.email)) newErrors.email = "Enter valid email";
    if(!form.mobile.trim()) newErrors.mobile = "Mobile is required";
    else if(!mobileRegex.test(form.mobile)) newErrors.mobile = "Enter 10 digit number";
    if(!form.password) newErrors.password = "Password is required";
    else if(!passwordRegex.test(form.password)) newErrors.password = "Min 8 chars, 1 Upper, 1 Lower, 1 Number, 1 Special";
    if(form.password!== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    if(!form.gender) newErrors.gender = "Select Gender";
    if(!form.collegeName.trim()) newErrors.collegeName = "College Name is required";
    if(!form.branch.trim()) newErrors.branch = "Branch is required";
    if(!form.graduationYear) newErrors.graduationYear = "Graduation Year is required";
    if(!form.terms) newErrors.terms = "You must accept Terms & Conditions";

    return newErrors;
  };

  // 4. onSubmit - preventDefault
  const handleSubmit = (e) => {
    e.preventDefault(); // page refresh aakadhu
    const validationErrors = validate();
    setErrors(validationErrors);

    if(Object.keys(validationErrors).length === 0){
      // 5. SUCCESSFUL REGISTRATION
      setSuccess(true);
      console.log("Form Data Submitted:", form);
      alert("Registration Successful!");

      // Clear form
      setForm({
        fullName: "", email: "", mobile: "", password: "", confirmPassword: "",
        gender: "", dob: "", collegeName: "", branch: "", graduationYear: "",
        skills: "", resume: null, terms: false
      });

      // 6. REGISTER AYAKA LOGIN KI VELLADANIKI - I DI LINE IMPORTANT
      setTimeout(() => navigate("/login"), 1500); // 1.5 sec tarvatha login ki
    }
  };

  // 7. onClick - Reset button
  const handleReset = () => {
    setForm({
      fullName: "", email: "", mobile: "", password: "", confirmPassword: "",
      gender: "", dob: "", collegeName: "", branch: "", graduationYear: "",
      skills: "", resume: null, terms: false
    });
    setErrors({});
    setSuccess(false);
  }

  return (
    <div style={{minHeight: '100vh', background: '#0a192f', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px'}}>
      <form onSubmit={handleSubmit} style={{background: '#112240', padding: '30px', borderRadius: '10px', width: '100%', maxWidth: '750px', color: 'white', boxShadow: '0 0 15px #64ffda'}}>
        <h2 style={{textAlign: 'center', color: '#64ffda', marginBottom: '20px'}}>Student Registration</h2>

        {success && <p style={{color: 'lightgreen', textAlign: 'center', fontWeight: 'bold'}}>✅ Registered Successfully!</p>}

        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}}>

          {/* Column 1 */}
          <div>
            <label>Full Name *</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter Full Name" style={inputStyle}/>
            {errors.fullName && <span style={errorStyle}>{errors.fullName}</span>}

            <label>Email Address *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter Email" style={inputStyle}/>
            {errors.email && <span style={errorStyle}>{errors.email}</span>}

            <label>Mobile Number *</label>
            <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Enter 10 Digit Number" style={inputStyle}/>
            {errors.mobile && <span style={errorStyle}>{errors.mobile}</span>}

            <label>Password *</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min 8 characters" style={inputStyle}/>
            {errors.password && <span style={errorStyle}>{errors.password}</span>}

            <label>Confirm Password *</label>
            <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Re-enter Password" style={inputStyle}/>
            {errors.confirmPassword && <span style={errorStyle}>{errors.confirmPassword}</span>}

            <label>Gender *</label>
            <select name="gender" value={form.gender} onChange={handleChange} style={inputStyle}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && <span style={errorStyle}>{errors.gender}</span>}

            <label>Date of Birth</label>
            <input name="dob" type="date" value={form.dob} onChange={handleChange} style={inputStyle}/>
          </div>

          {/* Column 2 */}
          <div>
            <label>College Name *</label>
            <input name="collegeName" value={form.collegeName} onChange={handleChange} placeholder="Enter College Name" style={inputStyle}/>
            {errors.collegeName && <span style={errorStyle}>{errors.collegeName}</span>}

            <label>Branch *</label>
            <input name="branch" value={form.branch} onChange={handleChange} placeholder="e.g. CSE, ECE" style={inputStyle}/>
            {errors.branch && <span style={errorStyle}>{errors.branch}</span>}

            <label>Graduation Year *</label>
            <input name="graduationYear" type="number" value={form.graduationYear} onChange={handleChange} placeholder="e.g. 2026" style={inputStyle}/>
            {errors.graduationYear && <span style={errorStyle}>{errors.graduationYear}</span>}

            <label>Skills</label>
            <input name="skills" value={form.skills} onChange={handleChange} placeholder="e.g. Java, React, SQL" style={inputStyle}/>

            <label>Resume Upload</label>
            <input name="resume" type="file" onChange={handleChange} style={inputStyle}/>

            <label style={{display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', marginTop: '10px'}}>
              <input name="terms" type="checkbox" checked={form.terms} onChange={handleChange} />
              I accept Terms & Conditions *
            </label>
            {errors.terms && <span style={errorStyle}>{errors.terms}</span>}
          </div>
        </div>

        {/* Buttons */}
        <div style={{display: 'flex', gap: '10px', marginTop: '20px'}}>
          <button type="submit" style={btnStyle}>Register</button>
          <button type="button" onClick={handleReset} style={{...btnStyle, background: '#ff5555'}}>Reset</button>
        </div>

        <p style={{textAlign: 'center', marginTop: '15px'}}>
          Already have account? <Link to="/login" style={{color: '#64ffda', fontWeight: 'bold'}}>Login</Link>
        </p>
      </form>
    </div>
  )
}

// CSS Styles
const inputStyle = {
  width: '100%', padding: '10px', margin: '5px 0 2px 0',
  background: '#0a192f', color: 'white', border: '1px solid #64ffda', borderRadius: '5px', outline: 'none'
}
const btnStyle = {
  width: '100%', padding: '12px', background: '#64ffda', color: '#0a192f',
  border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px'
}
const errorStyle = { color: '#ff5555', fontSize: '11px', display: 'block', marginBottom: '5px' }