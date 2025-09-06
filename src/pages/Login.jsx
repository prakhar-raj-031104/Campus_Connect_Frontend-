import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import axios from "axios";
import { auth } from "../firebase";
import styles from "../styles/Login.module.css";
import { useAuth } from "../context/AuthContext";
import { useLocation } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const {  login } = useAuth();


  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const redirectTo = params.get("redirectTo") || "/home";



const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("🟡 handleSubmit called");
  setError("");
  setIsSubmitting(true);

  try {
    // Call your backend directly with email & password (not Firebase)
    const response = await axios.post("http://localhost:5000/api/auth/login", {
      email: formData.email,
      password: formData.password
    });

    login(response.data.token, {
      id: response.data.user.id,
      email: response.data.user.email,
      name: response.data.user.name,
      provider: 'google'
    });

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));

    console.log("✅ Login successful, redirecting to /home...");

    navigate(redirectTo || "/home", { replace: true });
  } catch (err) {
    console.error("Login error:", err);
    setError(err.response?.data?.error || "Login failed. Please check your credentials.");
  } finally {
    setIsSubmitting(false);
  }
};

  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const signInWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const idToken = await result.user.getIdToken();

    const response = await axios.post(
      "http://localhost:5000/api/auth/google",
      { idToken }
    );

    if (response.data.redirect) {
      // Redirect to signup with Google user info (optional)
      console.log("✅ Google login successful, redirecting to /home...");

      navigate('/home', {
        state: {
          email: result.user.email,
          name: result.user.displayName || result.user.email.split('@')[0],
          uid: result.user.uid,
          provider: 'google'
        }
      });
      return;
    }

    // Existing user login
    login(response.data.token, {
      id: response.data.user.id,
      email: result.user.email,
      name: result.user.displayName || result.user.email.split('@')[0],
      firebase_uid: result.user.uid,
      provider: 'google'
    });

    localStorage.setItem("token", response.data.token); 
    localStorage.setItem("user", JSON.stringify(response.data.user));

    console.log("✅ Google login successful, redirecting to /home...");

    navigate("/home");
  } catch (error) {
    console.error("Google login error:", error);
    setError(error.response?.data?.error || "Google login failed. Please try again.");
  }
};

  return (
    <PageTransition>
      <div className={styles.login}>
        <div className={styles.loginContainer}>
          <h1>Login</h1>
          {error && <div className={styles.error}>{error}</div>}
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Password:</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.buttonGroup}>
              <button 
                type="submit" 
                className={styles.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Logging in...' : 'Login'}
              </button>
              <button
                type="button"
                onClick={signInWithGoogle}
                className={styles.googleButton}
              >
                <img
                  src="/googleLogo.png"
                  alt="Google logo"
                  style={{
                    width: "1.6em",
                    height: "1.6em",
                    marginRight: "25px",
                    verticalAlign: "middle",
                  }}
                />
                Sign in with Google
              </button>
            </div>
          </form>
          <p className={styles.signupLink}>
            Don't have an account? <Link to="/signup">Sign up here</Link>
          </p>
        </div>
      </div>
    </PageTransition>
  );
};

export default Login;