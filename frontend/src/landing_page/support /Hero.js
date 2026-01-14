import React from 'react';

function Hero() {
    return ( 
       <div className='container-fluid' style={{backgroundColor:"#f2efefff"}}> 
      <div className='row p-5 ms-5 ' id="supportWrapper" style={{display:"flex" , justifyContent :"space-between"}} >
        <h1 className='col-8'>Support Portal</h1>
        <a href='/tickets' className='btn btn-primary p-2 col-1'  >My tickets</a>
       </div>


       <div className='row mb-5' style={{textAlign:"center"}} id="searchbox" >
        <input type="text" className='col-8 p-3 ms-5 mb-5' placeholder='Search for articles , FAQs and more ' style={{  border:"1px solid gray", maginTop:"-40px"}} />

       </div>



      </div>
     );
}

export default Hero;