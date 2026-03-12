import React from 'react'

function Footer() {
    return (

        <footer style={{ backgroundColor: "#024731" }}>
            <div className='d-flex'>
                <h4 className='fs-2 fw-bold text-white ms-5 p-4 headingf'>GREEN BIN</h4>
                <div className='p-4 fs-3 text-white ms-auto'>
                    <i class="fa-brands fa-square-instagram ms-5"></i>
                    <i class="fa-brands fa-facebook ms-5"></i>
                    <i class="fa-brands fa-twitter ms-5"></i>
                    <i class="fa-brands fa-x-twitter ms-5"></i>
                    <i class="fa-brands fa-youtube ms-5"></i>
                </div>
            </div>
            <hr className='text-white p-2' />
            <div className='row'>
                <div className='col mx-5'>
                    <h6 className='text-white '>Products & Services</h6>
                    <p></p>
                    <p className='fw-light text-white'>
                        Residential Trash Collection &
                        Recycling
                    </p>
                    <p className='fw-light text-white'>
                        Commercial Waste Disposal &
                        Recycling

                    </p>
                    <p className='fw-light text-white'>Roll-Off Dumpster Rental</p>

                    <p className='fw-light text-white'>Bulk Trash Pickup</p>

                    <p className='fw-light text-white'>
                        Construction Waste Disposal
                        Bagster® - Dumpster in a
                        Bag@

                    </p>



                </div>
                <div className='col'>
                    <h6 className='text-white'>Customer Support</h6>
                    <p></p>
                    <p className='fw-light text-white'>
                        Billing & Invoice Help
                    </p>
                    <p className='fw-light text-white'>
                        Manage My Account
                        Log In to My GREEN BIN
                        Customer Support

                    </p>
                    <p className='fw-light text-white'>Request Extra Pickup</p>

                    <p className='fw-light text-white'>Report Missed Pickup</p>

                    <p className='fw-light text-white'>
                        Frequently Asked Questions

                    </p>



                </div>
                <div className='col'>
                    <h6 className='text-white'>Quick Info</h6>
                    <p></p>
                    <p className='fw-light text-white'> Recycling 101</p>
                    <p className='fw-light text-white'>Our Service Areas</p>
                    <p className='fw-light text-white'>Drop-Off Locations</p>

                    <p className='fw-light text-white'>Service Notifications</p>

                    <p className='fw-light text-white'>10 Yard Dumpster</p>
                    <p className='fw-light text-white'>20 Yard Dumpster</p>
                    <p className='fw-light text-white'>30 Yard Dumpster</p>
                    <p className='fw-light text-white'>Holiday Schedule</p>
                </div>
                <div className='col'>
                    <h6 className='text-white'>Our Company</h6>
                    <p></p>
                    <p className='fw-light text-white'> Who We Are</p>
                    <p className='fw-light text-white'>Why GREEN BIN?</p>
                    <p className='fw-light text-white'>Media Room</p>

                    <p className='fw-light text-white'>
                        Compliance & Ethics</p>

                    <p className='fw-light text-white'>Compliance & Ethics
                    </p>
                    <p className='fw-light text-white'>GREEN BIN Phoenix Open
                    </p>
                    <p className='fw-light text-white'>Sustainability Report</p>
                </div>

                <div className='col'>
                    <h6 className='text-white'> Work With Us</h6>
                    <p></p>
                    <p className='fw-light text-white'> Careers</p>
                    <p className='fw-light text-white'>Investors</p>
                    <p className='fw-light text-white'>Help</p>
                    <p className='fw-light text-white'>Suppliers</p>

                    <p className='fw-light text-white'>Acquisitions & Divestitures</p>

                    <p className='fw-light text-white'>Former Employee HR</p>
                    <p className='fw-light text-white'>Support</p>

                </div>

            </div>





            <div className='d-flex justify-content-evenly text-center p-5' style={{ backgroundColor: "#063929" }}>
                <div >
                    <p className='text-white'>  © 2026  Intellectual Property Holdings, L.L.C.</p>
                </div>
                <div className=" text-white">
                    {/* text-secondary */}
                    <span> Privacy Policy |</span>
                    <span>  Terms  of Use |</span>
                    <span>  Disputes/Arbitration |</span>
                    <span>  FAQs |</span>
                    <span>  Accessibility |</span>
                    <span>  Help</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer