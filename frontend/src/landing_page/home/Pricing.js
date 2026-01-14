import React from 'react';
import {Link} from 'react-router-dom'

function Pricing() {
    return ( 
         <div className="container mt-5">
            <div className="row">

                <div className="col-6 ">
                <h3 className='fw-normal  ' >Unbeatable pricinge</h3>
                <p className="mt-4" >We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                 <Link to='/Pricing' style={{textDecoration:"none"}} className='fs-6 mt-4'>See pricing<i class="fa-solid fa-arrow-right"></i></Link>

                </div>
                <div className="col-6">
                        <div className='row'>
                            <div className='col'  >
                                <img src='/pricing0.svg' alt='pricing1' className='img-fluid' />
                                <p className='text-center' style={{fontSize:"9px"}}  >Free account
                                opening</p>

                            </div>


                            <div  className='col' > 
                            <img src='/pricingEquity.svg' alt='pricing1' className='img-fluid' />
                            <p style={{fontSize:"9px"}} className='text-center'>Free equity delivery
                            and direct mutual funds</p>

                                
                            </div>

                            <div   className='col'>
                            <img src='/intradayTrades.svg' alt='pricing1' className='img-fluid' />
                            <p style={{fontSize:"9px"}} className='text-center'>Intraday and
                            F&O</p>

                                
                            </div>




                        

                    </div>

                </div>


            </div>
            
         </div>
     );
}

export default Pricing;