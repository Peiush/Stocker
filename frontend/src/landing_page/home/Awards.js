import React from 'react';

function Awards() {
    return ( 
        <div className="container  ">
            <div className='row '>
                <div className='col-6' >
                    <img src="/largestBroker.svg" alt="Awards" className='img-fluid p-5 ps-5 mb-2 ' />

                </div>

                <div className='col-6 mt-4' >
                    <h2 className='fw-normal fs-3 '   >Largest Stock Broker in India </h2>
                    <p className="fs-6 mb-5 fw-light mt-3">We are proud to be the largest stock broker in India, serving millions of customers with a commitment to excellence and innovation. Our platform offers a seamless trading experience, empowering investors to achieve their financial goals with confidence.</p>
                    <div className='row text-muted' >
                        <div className='col' >
                            <ul>
                                <li>Future and Options</li>
                                <li>Commodity derivates </li>
                                <li>Currency derivates</li>
                            </ul>

                        </div>

                        <div className='col' >
                        <ul> 
                                <li>Stock & IPOs</li>
                                <li>Direct mutual funds </li>
                                <li>Bonds and Gold</li>
                            </ul>


                        </div>

                     <img src="/pressLogos.png" alt="Awards Badges" className='img-fluid mt-3 ms-4  ' style={{width:"80%"}}/>
                    </div>

                     
                </div>

            </div>


        </div>
     );
}

export default Awards;