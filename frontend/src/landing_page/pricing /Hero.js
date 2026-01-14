import React from "react";

function Hero() {
  return (
    <div>
      <div className="container">
        <div className="row text-center  mt-5" >
          <h2>Charges</h2>
          <p className="fs-5 text-muted ">
            Transparent and competitive pricing for all your trading needs
          </p>

          <hr className="mb-2 mt-5"  ></hr>
          <div className="col mt-4 ">
            <img src="/pricing0.svg" alt="pricing1" className="img-fluid" style={{width:"65%"}} />
            <h4 className="fw-normal" >Free equity delivery</h4>
            <p className="mt-3 text-muted">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.
            </p  >
            
          </div>

          <div className="col mt-4">
            <img
              src="/pricingEquity.svg"
              alt="pricing1"
              className="img-fluid"
              style={{width:"65%"}}
            />
           <h4 className="fw-normal" >Intraday and F&O trades</h4>
           <p className="mt-3 text-muted" >
           Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.
           </p>
          </div>

          <div className="col mt-4 ">
            <img
              src="/intradayTrades.svg"
              alt="pricing1"
              className="img-fluid"
              style={{width:"65%"}}
            />
            <h4 className="fw-normal">Free equity delivery</h4>
            <p className="mt-3 text-muted">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
