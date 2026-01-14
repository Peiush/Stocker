import React from 'react';


function RightSection({imageURL,productName,productDesc ,tryDemo}) {
    return (  
        <div className="container">
         <div className='row' >

       <div className='col-4 >'  style={{marginTop:"200px"}} >
               <h3 className='fw-normal fs-3 '>{productName}</h3>
               <p className="fs-6  fw-light mt-3">{productDesc}</p>
               <a href={tryDemo} style={{textDecoration:"none"}} >Try <i class="fa-solid fa-arrow-right"></i></a>
        </div>

           <div className='col-8'   >
               <img src={imageURL} alt={productName} className='img-fluid' style={{width:"90%"}} />
        </div>

       </div>
   </div>
    );
}

export default RightSection;