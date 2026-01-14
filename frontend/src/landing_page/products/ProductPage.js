import React from 'react';
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
// import Universe from './Universe';


function ProductPage() {
    return ( 
        <>
        <Hero/>
        <LeftSection imageURL="/kite.png" tryDemo="http://localhost:5173/"  productName="Kite" productDesc="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices." />
        <RightSection imageURL="/console.png" tryDemo="/tryConsole"  productName="Console" productDesc="The one-stop solution to manage all your investments with detailed insights. Monitor your portfolio, track your investments, and analyze your performance across asset classes - all in one place." />
         </>
     );
}

export default ProductPage;