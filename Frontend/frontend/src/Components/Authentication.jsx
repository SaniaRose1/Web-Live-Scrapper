import {useState} from 'react'
import { useNavigate } from 'react-router-dom';


const Authentication = () => {
 const [name, setName] = useState('');
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [message, setMessage] = useState('');
 const navigate = useNavigate();


async function register() {
    const data = {
        name: name,
        email: email,
        password: password
    }

  try{
  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  console.log(result);
  if(result.ok){
    console.log("Registration Successful");
    setMessage("Registration Successful. Please login.");
  }
}
catch(error){
  console.error("Something Went Wrong" , error);
}
}   


async function login() {
    const data = {
        email: email,
        password: password
    }
    try{
  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  
  console.log("Response" , result);
  if(res.ok){
    localStorage.setItem("user", JSON.stringify(result.user));
    localStorage.setItem("token", JSON.stringify(result.token));
    navigate("/scraping");
    console.log("Login Successful");
  } else {
    console.error("Login Failed", result);
  }
}catch(error){
  console.error("Something Went Wrong" , error);
}
}
   return (
  <div className="auth-page">
    <div className="auth-wrapper">

      <div className="auth-left">
        <div className="brand">
          <span className="brand-icon">✦</span>
          WEBSCRAPPER
        </div>

        <div className="welcome-content">
          <span className="welcome-tag">WELCOME TO WEBSCRAPPER</span>
          <h1>Your journey<br />starts here.</h1>
          <p>
            A smarter and simpler way to manage
            your account. Sign in and explore
            everything waiting for you.
          </p>
          <div className="decorative-circle"></div>
        </div>

        <p className="left-footer">
          © 2026 WebScrapper. All rights reserved.
        </p>
      </div>

      <div className="auth-right">
        <div className="auth-form">

          <div className="form-heading">
            <span className="small-label">GET STARTED</span>
            <h2>Welcome back!</h2>
            <p>Please enter your details to continue.</p>
          </div>

          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <button className="login-btn" onClick={login}>
            Login to your account <span>→</span>
          </button>

          <div className="or-divider">
            <span>OR</span>
          </div>

          <button className="register-btn" onClick={register}>
            Create a new account
          </button>

          <p className="form-footer">
            Secure authentication · Simple experience
          </p>

        </div>
      </div>

    </div>
    {message && <span className="message-box">{message}</span>}
  </div>
);
};

export default Authentication;