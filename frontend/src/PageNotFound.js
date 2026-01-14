import React from 'react';
import { Link } from 'react-router-dom';

function PageNotFound() {
    return ( 
        <div className="container text-center mt-5" style={{height: "80vh"}}>
            <h1 className="text-danger">404 - Page Not Found</h1>
            <p>Sorry , the page you are looking for does not exist.</p>
            <Link to="/" className="btn btn-primary mt-3">Go to Home</Link>
        </div>
     );
}

export default PageNotFound;