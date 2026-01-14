import React from 'react';
import {Link} from 'react-router-dom'

function OpenAccount() {
    return (
        <div className="container mt-5 mb-5">
            <div className="row">
                <h3 className='text-center fw-normal mt-5'>Open a Trading account</h3>
                <p className="text-center text-muted mb-4 mt-3">Start your investment journey with us today. Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <Link to="/signup" className="btn btn-primary col-3" style={{ margin: "0 auto ", width: "160px" }}>Sign up for free</Link>

            </div>
        </div>
    );
}

export default OpenAccount;