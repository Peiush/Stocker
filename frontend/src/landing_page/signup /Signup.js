import React, { useState } from 'react';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // ✅ Validation Function
  const validate = () => {
    let tempErrors = {};

    if (!username.trim()) tempErrors.username = "Username is required";
    else if (username.length < 3) tempErrors.username = "Username must be at least 3 characters";

    if (!email) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email))
      tempErrors.email = "Email is invalid";

    if (!password) tempErrors.password = "Password is required";
    else if (password.length < 6)
      tempErrors.password = "Password must be at least 6 characters";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // ✅ Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    try {
      await axios.post("http://localhost:8080/signup", {
        username,
        email,
        password
      });

      alert("User registered successfully");
      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h3 className="text-center fw-normal mt-5">
        Open a free demat and trading account online
      </h3>
      <h5 className="text-center text-muted mt-3">
        Start investing brokerage free and join a community of 1.6+ crore investors and traders
      </h5>

      <div className="row">
        {/* Illustration */}
        <div className="col-6 mt-5">
          <img
            src="account_open.svg"
            alt="Signup Illustration"
            className="mt-4"
            style={{ width: "100%" }}
          />
        </div>

        {/* Form */}
        <div className="col-6 mt-5 p-5">
          <h5>Signup Now</h5>

          <form className="mt-3" onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control mb-1 p-3"
              placeholder="Username"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
            {errors.username && <small className="text-danger">{errors.username}</small>}

            <input
              type="email"
              className="form-control mt-3 mb-1 p-3"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            {errors.email && <small className="text-danger">{errors.email}</small>}

            <input
              type="password"
              className="form-control mt-3 mb-1 p-3"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            {errors.password && <small className="text-danger">{errors.password}</small>}

            <br></br>
            <Link to="/login" className=" text-decoration-none">
              Already have an account? Login
            </Link>

            <br></br>

              <button
              type="submit"
              className="btn btn-primary p-3 mt-2"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>
        </div>
      </div>

      {/* Steps Section */}
      <div className="row mt-5 mb-5 bg-light">
        <div className="col-8 mx-auto">
          <h3 className="text-center fw-normal mt-5 mb-5">
            Easy Steps to Open Your Account
          </h3>

          <div className="row">
            <div className="col">
              <img src="steps-acop.svg" alt="Steps" style={{ width: "100%" }} />
            </div>

            <div className="col ms-5">
              <h5 className="fw-normal mt-4"><ArrowRightIcon /> Enter the requested details</h5>
              <h5 className="fw-normal mt-4"><ArrowRightIcon /> Complete e-sign & verification</h5>
              <h5 className="fw-normal mt-4"><ArrowRightIcon /> Start investing!</h5>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Signup;
