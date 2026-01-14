import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // ✅ Validation function
  const validate = () => {
    let tempErrors = {};

    if (!username.trim())
      tempErrors.username = "Username is required";

    if (!password)
      tempErrors.password = "Password is required";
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
      await axios.post(
        "http://localhost:8080/login",
        { username, password },
        { withCredentials: true } // important for passport sessions
      );

      alert("User logged in successfully");
      navigate("/");

    } catch (error) {
      alert(error.response?.data?.message || "Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h3 className="text-center fw-normal mt-5">
        Easy.Fast.Transparent.
      </h3>
      <h5 className="text-center fw-normal mt-3">
        Start investing brokerage free and join a community of 1.6+ crore investors and traders
      </h5>

      <div className="row">
        {/* Login Form */}
        <div className="col-6 mt-5 p-5">
          <h5>Login to Your Account</h5>

          <form className="mt-3" onSubmit={handleSubmit}>

            <input
              type="text"
              className="form-control mb-1 p-3"
              placeholder="Username"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
            {errors.username && (
              <small className="text-danger">{errors.username}</small>
            )}

            <input
              type="password"
              className="form-control mt-3 mb-1 p-3"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            {errors.password && (
              <small className="text-danger">{errors.password}</small>
            )}
            <br></br>
            <Link to="/signup" className=" text-decoration-none">
              Don't have an account? Signup
            </Link>
               
             <br></br>  
            <button
              type="submit"
              className="btn btn-primary p-3 mt-2"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>

        {/* Illustration */}
        <div className="col-6 mt-5">
          <img
            src="login_F.png"
            alt="Login Illustration"
            style={{ width: "100%" }}
            className="mt-4"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
