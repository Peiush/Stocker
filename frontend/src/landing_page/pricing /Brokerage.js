import React from 'react';
function Brokerage() {
    return ( 
       <div className='container' >
        <div className="row ms-5 mt-5" >
          <h3 className='mt-5 ' >Charges for account opening </h3>
          
          <div className='row  mt-4 ' >
          <div className="col-7 mt-2 border ">
            <p className='fw-semibold' >Type of Account</p>
            <p className=' mt-3 border-top ' >Online Account</p>
            <p>Offline Account</p>
            <p>NRI account (offline only)</p>
            <p>Partnership, LLP, HUF, or Corporate accounts (offline only)</p>

          </div>


          


          <div className="col-2 mt-2 border " >
            <p className='fw-semibold '  >Charges</p>
            <p className='border-top' >FREE</p>
            <p>FREE</p>
            <p>₹ 500</p>
            <p>₹ 500</p>

          </div>
          </div>

        </div>

        <div className='row ms-5 mt-5'>
          <h3  >Charges for optional value added services</h3>

          <div className="col-3 mt-4 border ">
            <p className='fw-semibold' >Service</p>
            <p className=' mt-3 border-top ' >Tickertape</p>
            <p>Smallcase</p>
            <p>Kite Connect</p>

          </div>

          <div className="col-3 mt-4 border " >
            <p className='fw-semibold ' >Billing Frquency</p>
            <p className='border-top' >Monthly / Annual</p>
            <p>Per transaction</p>
            <p>Monthly</p>

          </div>
          


          <div className="col-3 mt-4 border " >
            <p className='fw-semibold '  >Charges</p>
            <p className='border-top' >Free: 0 | Pro: 249/2399</p>
            <p>Buy & Invest More: 100 | SIP: 10</p>
            <p>	Connect: 500 | Personal: Free</p>

          </div>

          




        </div>

       </div>
     );
}

export default Brokerage;