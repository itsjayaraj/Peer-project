import React,{useState} from "react";
import "./Login.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signupuser = async (e) => {
    e.preventDefault(); 

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup successful!");
      navigate("/");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <section>
      {[...Array(150)].map((_, index) => (
        <span key={index}></span>
      ))}

      <div className="signin">
        <div className="content">
          <h2>Sign Up</h2>

          <form className="form" onSubmit={signupuser}>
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
              <input type="submit" value="Sign Up" />
            </div>

            <div className="links text-blue-400">
              <p>
                Already have an account? <Link to="/">Login</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
export default Signup;
