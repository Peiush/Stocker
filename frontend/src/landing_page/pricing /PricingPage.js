import Brokerage from "./Brokerage";
import Hero from "./Hero";
import OpenAccount from "../OpenAccount";

import React from 'react';

function PricingPage() {
    return ( 
        <>
           <Hero/>
           <OpenAccount/>
           <Brokerage/>
        </>
     );
}

export default PricingPage;