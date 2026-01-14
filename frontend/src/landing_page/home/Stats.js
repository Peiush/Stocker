import React from 'react';
import {Link} from 'react-router-dom'
 
function Stats() {
    return (  
        <div className="container p-5">
            <div className='row'>
                <div className='col-5 mt-3'>
                    <h3 className='fw-normal fs-3' >Trust with confidence</h3>

                    <h4 className='fw-normal mt-5 fs-5 '>Customer-first always</h4>
                    <p className='fw-light  ' >That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>


                    <h4 className='fw-normal mt-4 fs-5 ' >No spam or gimmicks</h4>  
                    <p className='fw-light'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p> 


                    <h4 className='fw-normal mt-4 fs-5 ' >The Zerodha universe</h4>  
                    <p className='fw-light'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p> 

                      
                    <h4 className='fw-normal mt-4 fs-5  ' >Do better with money</h4>  
                    <p className='fw-light'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p> 
  




                </div>

                <div className='col-7'>
                    <img src="/ecosystem.png" alt="trustImage" className='img-fluid mt-5 pt-1' style={{width:"90%"}} />
                    <div className='d-flex justify-content-center  ' >
                        <Link to='/Products' className='me-5' style={{textDecoration:"none"}} >Explore our products <i class="fa-solid fa-arrow-right"></i></Link>
                        <Link to='http://localhost:5173/' className='ms-5' style={{textDecoration:"none"}} >Try kite demo</Link>

                    </div>

                 </div>

            </div>

        </div>
    );
}

export default Stats;