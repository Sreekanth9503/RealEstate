import React from 'react';
import Image from './assets/image5.jpg';
import img1 from './assets/image1.jpg';
import img2 from './assets/image2.jpg';
import img3 from './assets/image3.jpg';
import img4 from './assets/image4.jpg';
import pdf from "./assets/Saraswati-Town-Sanction-Map.pdf"
import { Link } from 'react-router';

const Saraswati = () => {
    return (
        <div>
            <section className="saraswati-hero text-light d-flex align-items-center justify-content-center">
                <div className="container text-center">
                    <h1 className="fw-bold display-5 mb-3 animate-slide "> Vijaya Sarawswati Town </h1>
                    <p className="lead mb-4 fw-medium text-light animate-slide">NMRDA Sanctioned RL Plots | MIHAN Touch | Near
                        AIIMS, IIM & Metro</p>
                    <Link to={pdf} download
                        className="btn btn-primary px-4 py-2 mb-3 rounded-pill shadow-sm glow-btn-alt">
                        <i className="bi bi-download me-2"></i>Download Sanction Map (PDF)
                    </Link>
                </div>
            </section>
            <section id="details" className="py-5 bg-light">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <img src={Image} className="img-fluid rounded shadow-sm" alt="Saraswati Town Layout" />
                        </div>
                        <div className="col-lg-6">
                            <h2 className="fw-bold text-primary mb-3">About Vijaya Saraswati Town</h2>
                            <h5 className="text-danger fw-bold ">RERA - PP1190002501389</h5>
                            <p className="text-muted fs-5">
                                <strong>Vijaya Saraswati Town</strong> is a premium residential layout developed by
                                <strong>Saraswati
                                    Infra</strong>,
                                offering <strong>NMRDA Sanctioned & RERA Registered RL Plots</strong> in the rapidly growing
                                region of New Nagpur near MIHAN.
                                Designed for modern living, the township blends elegant planning, eco-friendly surroundings, and
                                easy
                                accessibility to key destinations.
                            </p>
                            <p className="text-secondary">
                                Strategically located close to <strong>AIIMS, IIM, ISKCON Temple, D-Mart, Godrej Forest
                                    Estate</strong>,
                                and just <strong>500 meters from the Metro Station</strong>, Saraswati Town ensures seamless
                                connectivity to
                                major landmarks while keeping you surrounded by peace and greenery.
                            </p>
                            <p className="text-secondary">
                                With well-laid roads, infrastructure, and clear title documentation, Saraswati Town
                                is more than
                                just an address — it’s an investment in comfort, growth, and trust.
                            </p>
                            <div className="mt-4 text-center">
                                <Link to="/contact"
                                    className="btn btn-primary px-4 py-2 me-3 mb-3 rounded-pill shadow-sm glow-btn">
                                    <i className="bi bi-house-door  me-2"></i>Book Your Plot Now
                                </Link>
                                <Link to={pdf} download
                                    className="btn btn-outline-primary px-4 py-2 mb-3 rounded-pill shadow-sm glow-btn-alt">
                                    <i className="bi bi-download me-2"></i>Download Sanction Map (PDF)
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-5 bg-white project-gallery">
                <div className="container text-center">
                    <h2 className="fw-bold text-danger fs-1 mb-4">Vijaya Saraswati Town Gallery</h2>
                    <p className="text-muted fw-semibold mb-3">
                        Explore glimpses of our beautifully developed layout — designed with perfection, greenery, and
                        future-ready infrastructure.
                    </p>
                    <div className="row g-4">
                        <div className="col-md-6 col-lg-3">
                            <div className="gallery-card shadow-sm rounded overflow-hidden">
                                <img src={img1} className="img-fluid gallery-img"
                                    alt="Main Entrance of Saraswati Town"/>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3">
                            <div className="gallery-card shadow-sm rounded overflow-hidden">
                                <img src={img2} className="img-fluid gallery-img" alt="Wide Cement Roads"/>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3">
                            <div className="gallery-card shadow-sm rounded overflow-hidden">
                                <img src={img3} className="img-fluid gallery-img" alt="Green Plantation Area"/>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3">
                            <div className="gallery-card shadow-sm rounded overflow-hidden">
                                <img src={img4} className="img-fluid gallery-img" alt="Ready-to-Build Open Plots"/>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Saraswati