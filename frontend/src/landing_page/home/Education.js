import React from 'react';

function Education() {
    return (  
        <div className="container mt-5 mb-5">
            <div className='row' >

                <div className="col-5" >
                    <img src="/education.svg" alt="Education" className='img-fluid p-5 ps-5 mb-2 ' />

                </div>

                <div  className="col-1" >

                </div>


                <div  className="col-6 mt-5 " >
                    <h3 className='fw-normal' >Free and open market education</h3>
                    <p className="fs-6 mb-4 fw-light mt-3">We believe in empowering investors with knowledge. Varsity, our comprehensive educational platform, offers free modules on a wide range of financial topics, helping you make informed investment decisions.</p>
                    <a href='/Explore Varsity' style={{textDecoration:"none"}} className='fs-6 mt-4 mb-5'>Explore Varsity<i class="fa-solid fa-arrow-right"></i></a>

                    <p className="fs-6 mb-4 mt-4 fw-light ">
                    TradingQ&A, the most active trading and investment community in India for all your market related queries.
                    </p><a href='/TradingQ&A' style={{textDecoration:"none"}} className='fs-6 mt-4 mb-5'>TradingQ&A<i class="fa-solid fa-arrow-right"></i></a>

                </div>
                







            </div>
         </div>
    );
}

export default Education;