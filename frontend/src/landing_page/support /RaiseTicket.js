import React from "react";

function RaiseTicket() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row mt-4">
        <div className="col-8">
          <div class="accordion" id="accordionExample">
            <div class="accordion-item">
              <h2 class="accordion-header">
                <button
                  class="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                >
                  Account Opening
                </button>
              </h2>
              <div
                id="collapseOne"
                class="accordion-collapse collapse show"
                data-bs-parent="#accordionExample"
 >
                <div class="accordion-body">
                  <a href="/Resident-Individual" style={{textDecoration: "none"}}>Resident individual</a><br></br>
                  <a href="/Minor" style={{textDecoration: "none"}}>Minor</a><br></br>
                  <a href="/NRI" style={{textDecoration: "none"}}>Non Resident Indian (NRI)</a><br></br>
                  <a href="/Company-Partnership-HUF-LLP" style={{textDecoration: "none"}}>Company, Partnership, HUF and LLP</a><br></br>
                </div>
              </div>
            </div>
            <br></br>
            
            <div class="accordion-item border">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  Your Account
                </button>
              </h2>
              <div
                id="collapseTwo"
                class="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div class="accordion-body">
                    <a href="/your-profile" style={{textDecoration: "none"}}>Your Profile</a><br></br>
                    <a href="/account-modification" style={{textDecoration: "none"}}>Account Modification</a><br></br>
                    <a href="/account-settings" style={{textDecoration: "none"}}>Account Settings</a><br></br>
                    <a href="/account-verification" style={{textDecoration: "none"}}>Account Verification</a><br></br>
                    <a href="/account-closure" style={{textDecoration: "none"}}>Account Closure</a><br></br> 
                </div>
              </div>
            </div>
            <br></br>
            <div class="accordion-item border">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  Funds
                </button>
              </h2>
              <div
                id="collapseThree"
                class="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div class="accordion-body">
                    <a href="/adding-funds" style={{textDecoration: "none"}}>Adding Funds</a> <br></br>
                    <a href="/withdrawing-funds" style={{textDecoration: "none"}}>Withdrawing Funds</a> <br></br>
                    <a href="/fund-transfer-issues" style={{textDecoration: "none"}}>Fund Transfer Issues</a> <br></br>
                    <a href="/refund-status" style={{textDecoration: "none"}}>Refund Status</a><br></br>
                    <a href="/payment-methods" style={{textDecoration: "none"}}>Payment Methods</a><br></br>
                  
                </div>
              </div>
            </div>
            <br></br>

            <div class="accordion-item border">
              <h2 class="accordion-header">
                <button
                  class="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  Coins
                </button>
              </h2>
              <div
                id="collapsefour"
                class="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div class="accordion-body">
                    <a href="/Mutual-funds" style={{textDecoration: "none"}}>Mutual Funds</a> <br></br>
                    <a href="/payment-and-orders" style={{textDecoration: "none"}}>Payment and Orders</a> <br></br>
                    <a href="/General" style={{textDecoration: "none"}}>General</a> <br></br>
                    <a href="/refund-status" style={{textDecoration: "none"}}>Refund Status</a><br></br>
                    <a href="/payment-methods" style={{textDecoration: "none"}}>Payment Methods</a><br></br>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-3 border p-3 ms-5" style={{height: "fit-content"}}>
          <h3 className="ms-4 mb-3">Quick Links</h3>
            <div className="ms-4 mt-3">
                <ul>
                <li><a href="/faqs" style={{textDecoration: "none"}}>FAQs</a></li>
                <li><a href="/support-portal" style={{textDecoration: "none"}}>Support Portal</a></li>
                <li><a href="/contact-us" style={{textDecoration: "none"}}>Contact Us</a></li>
                <li><a href="/file-complaint" style={{textDecoration: "none"}}>File a Complaint</a></li>
                <li><a href="/complaint-status" style={{textDecoration: "none"}}>Complaint Status</a></li>
                <li><a href="/bulletin" style={{textDecoration: "none"}}>Bulletin</a></li>
                <li><a href="/circulars" style={{textDecoration: "none"}}>Circulars</a></li>
                </ul>
             </div>   









        </div>






      </div>
    </div>
  );
}

export default RaiseTicket;
