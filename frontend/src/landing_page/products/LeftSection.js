import React from 'react';


function LeftSection({imageURL,productName,productDesc ,tryDemo}) {
    return ( 
        <div className="container">
             <hr className='mt-5 mb-5'></hr>

            <div className='row' >
                <div className='col-7'>
                    <img src={imageURL} alt={productName} className='img-fluid' style={{width:"80%"}} />
                </div>

               

                <div className='col-4 ms-3  >'  style={{marginTop:"80px"}} >
                    <h3 className='fw-normal fs-3 '>{productName}</h3>
                    <p className="fs-6  fw-light mt-3">{productDesc}</p>
                    <a href={tryDemo} style={{textDecoration:"none"}} >Try <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
     );
}

export default LeftSection;