import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return(
    <div className="navbarr sticky-top">
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
      <Link className="navbar-brand " to="/"><img src="/stocker1.png" alt="logo" style={{width:"15%"}}></img> </Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse " id="navbarNavAltMarkup"  >
       <div className="navbar-nav ms-auto me-5 d-flex gap-4">
        <Link className="nav-link fw-bold" to="/signup">Signup</Link>
        <Link className="nav-link fw-bold" to="/About">About</Link>
        <Link className="nav-link fw-bold" to="/Products">Products</Link>
        <Link className="nav-link fw-bold" to="/Pricing">Pricing</Link>
        <Link className="nav-link fw-bold" to="/Support">Support</Link>
        <Link className="nav-link fw-bold" to="/user">User</Link>
    </div>
    </div>
  </div>
</nav>
    </div>
  );
}

export default Navbar;
