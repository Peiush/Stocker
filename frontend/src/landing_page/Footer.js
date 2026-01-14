import React from 'react';

function Footer() {
    return (  
         

        <div className='bg-light mt-5 ' >
            <hr></hr>
        <div className="container">
           <div className = "row " >

            <div className='col mt-4'>
            {/* <img src="/logo.svg" alt="logo" className='mb-4 mt-4' style={{width:"30%"}} /> */}
            <p>© 2010 - 2025, Stocker Broking Ltd. <br></br>All rights reserved.</p>
             </div>

            <div className='col'>
                <h5 className='text-center mt-3 mb-3' >Support</h5>
                <div className='text-center'  >
                    <a href="/contact-us" style={{textDecoration:"none" , color:"black" , marginBottom:"20px"}}>Contact us</a><br></br>    
                    <a href="/support-portal"style={{textDecoration:"none", color:"black"}}>Support portal</a><br></br>   
                    <a href="/file-complaint" style={{textDecoration:"none", color:"black"}}>How to file a complaint?</a><br></br>   
                    <a href="/complaint-status" style={{textDecoration:"none", color:"black"}}>Status of your complaints</a><br></br>   
                    <a href="/bulletin" style={{textDecoration:"none", color:"black"}}>Bulletin</a><br></br>   
                    <a href="/circular" style={{textDecoration:"none", color:"black"}}>Circular</a><br></br>   
                    </div>
               
            </div>

            <div className='col'>
                <h5 className='text-center mt-3 mb-3' >Company</h5>
                <div className='text-center '  >
                    <a href="/about-us" style={{textDecoration:"none" , color:"black" , marginBottom:"20px"}}>About us</a><br></br>    
                    <a href="/careers"style={{textDecoration:"none", color:"black"}}>Careers</a><br></br>   
                    <a href="/media" style={{textDecoration:"none", color:"black"}}>Media</a><br></br>   
                    <a href="/partners" style={{textDecoration:"none" , color:"black"}}>Partners</a><br></br>   
                    <a href="/security" style={{textDecoration:"none" , color:"black"}}>Security</a><br></br>   
                    <a href="/blog" style={{textDecoration:"none" , color:"black"}}>Blog</a><br></br>   
                    </div>



            </div>

            <div className='col'>
                <h5 className='text-center mt-3 mb-3'  >Resources</h5>
                <div className='text-center ' >
                    <a href="/pricing" style={{textDecoration:"none" , color:"black"}}>Pricing</a><br></br>    
                    <a href="/api"style={{textDecoration:"none" , color:"black"}}>API</a><br></br>   
                    <a href="/products" style={{textDecoration:"none" , color:"black"}}>Products</a><br></br>   
                    <a href="/platforms" style={{textDecoration:"none" , color:"black"}}>Platforms</a><br></br>   
                    <a href="/education" style={{textDecoration:"none" , color:"black"}}>Education</a><br></br>   
                    <a href="/events" style={{textDecoration:"none" , color:"black"}}>Events</a><br></br>   
                    </div>

               </div>     

               <div className='col'>
                <h5 className='text-center mt-3 mb-3'  >Legal</h5>
                <div className='text-center ' >
                    <a href="/disclosures" style={{textDecoration:"none" , color:"black"}}>Disclosures</a><br></br>    
                    <a href="/terms-and-conditions"style={{textDecoration:"none" , color:"black"}}>Terms and conditions</a><br></br>   
                    <a href="/privacy-policy" style={{textDecoration:"none" , color:"black"}}>Privacy policy</a><br></br>   
                    <a href="/cookie-policy" style={{textDecoration:"none" , color:"black"}}>Cookie policy</a><br></br>   
                    <a href="/risk-disclosure" style={{textDecoration:"none" , color:"black"}}>Risk disclosure</a><br></br>   
                    <a href="/sitemap" style={{textDecoration:"none" , color:"black"}}>Sitemap</a><br></br>   
                    </div>

               </div>



           </div>

           <p   className=" text-muted mb-4 mt-5" style={{fontSize:"10px"}} >
           Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; SEBI Registration no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF
           </p>
        
        <p className="text-muted mb-4" style={{fontSize:"10px"}}>
        Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances
        </p>

        <p className="text-muted mb-4" style={{fontSize:"10px"}}>
        Investments in securities market are subject to market risks; read all the related documents carefully before investing.
        <br></br>
        <br></br>

Attention investors: 1. Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2. Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3. Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.
        </p>












        </div>
        </div>
    );
}

export default Footer;