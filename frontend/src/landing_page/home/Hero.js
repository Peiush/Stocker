import React from 'react';
import { Link } from "react-router-dom";


function Hero() {
    return ( 
        <div className='container p-5  '>
            <div className='row'>
                <img src="/homeHero.png" alt="heroImage" className='mb-2'  />
                <h2 className='text-center mt-5 fw-normal fs-3' >Invest in Everything </h2>
                <p className="text-center text-muted" >Online platform to invest in stocks, derivates, mutual funds, and more </p>
                <Link to="/signup" className="btn btn-primary p-2 fs-6 mb-5"  style={{width:"140px" , margin:"0 auto "}} >Signup now</Link>
                
            </div>

        </div>
     );
}

export default Hero;