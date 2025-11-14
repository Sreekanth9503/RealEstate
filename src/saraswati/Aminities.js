import React from 'react';
import image from './assets/image5.jpg';
import { Link } from 'react-router';

const Aminities = () => {
  return (
    <>
        <section id="land-sale" className="land-sale-section text-light py-5">
        <div className="overlay"></div>
        <div className="container position-relative">
            <div className="row align-items-center ">
                <div className="col-lg-6">
                    <h2 className="fw-bold text-light mb-3">Premium Plots in Saraswati & Arohan Town</h2>
                    <p className=" mb-3  text-light">
                        Discover your dream investment with <strong>Vijaya Saraswati Town</strong> and
                        <strong>Arohan-Saraswati Town</strong> — two of the most promising real estate projects near
                        MIHAN,
                        offering excellent connectivity and modern infrastructure.
                    </p>
                    <p className="text-light">
                        These layouts are strategically located along the <strong>45-meter Samruddhi Highway</strong>,
                        near landmarks such as <strong>AIIMS, IIM, Godrej Forest Estate, D-Mart, ISKCON Temple, and the
                            MIHAN Project</strong>.
                        Whether you’re looking to build your dream home or make a long-term investment, these plots are
                        ready for construction
                        and come with complete legal clarity.
                    </p>
                    <div className="row g-3 mt-4">
                        <div className="col-6">
                            <div className="feature-box d-flex align-items-center">
                                <i className="bi bi-droplet-fill text-info fs-3 me-3"></i>
                                <p className="mb-0">24/7 Water Supply</p>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="feature-box d-flex align-items-center">
                                <i className="bi bi-lightning-charge-fill text-warning fs-3 me-3"></i>
                                <p className="mb-0">Underground Electricity</p>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="feature-box d-flex align-items-center">
                                <i className="fa-solid fa-road me-3"style={{ fontSize: "30px", color: "#28a745" }}></i>
                                <p className="mb-0">40 & 60 Ft Cement Roads</p>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="feature-box d-flex align-items-center">
                                <i className="bi bi-tree-fill text-success fs-3 me-3"></i>
                                <p className="mb-0">Green Landscape & Plantation</p>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="feature-box d-flex align-items-center">
                                <i className="bi bi-map text-danger fs-3 me-3"></i>
                                <p className="mb-0">NMRDA Sanctioned & RERA Registered</p>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="feature-box d-flex align-items-center">
                                <i className="bi bi-house-check-fill text-primary fs-3 me-3"></i>
                                <p className="mb-0">Bank Loan up to 90% Available</p>
                            </div>
                        </div>
                    </div>
                    <Link to="/contact"
                        className="btn btn-warning text-dark mb-3 mt-4 fw-semibold px-4 py-3 rounded-pill shadow-sm">
                        Book Your Plot Now
                    </Link>
                </div>
                <div className="col-lg-6 text-center">
                    <img src={image} alt="Saraswati and Arohan Town Plots"
                        className="img-fluid rounded shadow-lg land-img"/>
                </div>
            </div>
        </div>
    </section>

    </>
  )
}

export default Aminities