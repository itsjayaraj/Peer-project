import React, { useEffect, useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const navigate = useNavigate();
  useEffect(() => {
    auth.onAuthStateChanged((user) => {
      if (user) {
        navigate("/projectfeed");
      }
    });
  }, []);
  function Loginuser() {
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Login successful!");
        navigate("/projectfeed");
      })
      .catch((error) => {
        console.log(error.message);
        alert(error.message);
      });
  }  

  const [email, setEmail] = useState("");  
  const [password, setPassword] = useState("");

  const loginuser = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("Login successful!");
      navigate("/projectfeed");
    } catch (error) {
      console.log(error.message);
      alert(error.message);
    }
  };

  return (
    <section>
      {[...Array(150)].map((_, index) => (
        <span key={index}></span>
      ))}

      <div className="signin">
        <div className="content">
          <h2>Login</h2>

        
          <form className="form" onSubmit={loginuser}>
            
            <div className="inputBox">
              <input
                type="email"
                onChange={(e) => setEmail(e.target.value)} 
                required
              />
              <i>Email</i>
            </div>

            <div className="inputBox">
              <input
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <i>Password</i>
            </div>

            <div className="inputBox">
              <input type="submit" value="Login" />
            </div>

            <div className="links text-blue-400">
              <p>
                Don't have an account?{" "}
                <Link to="/signup">Sign Up</Link>
              </p>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
}

export default Login;