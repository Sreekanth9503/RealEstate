import React from 'react'
import logo1 from './assets/image1.jpg'
import logo2 from './assets/image2.jpg'
import logo3 from './assets/image3.jpg'
import Projects from './Projects'
import BankLoan from './BankLoan'
import MainCarousel from './MainCarousel'
import Aminities from './Aminities'
import { Link } from 'react-router'
const Home = () => {
    return (
        <>
            <MainCarousel/>
            <section id="properties" className="py-5 bg-light">
                <div className="container">
                    <h2 className="text-center mb-3 fs-2 fw-bold text-primary"> Modern Living <span className='text-dark'>,</span><span className='text-danger'> Smart Investments</span></h2>
                    <p className="text-center text-secondary fw-medium mb-3 fs-5">
                        Experience the perfect blend of comfort and convenience — our developed layouts offer all essential
                        amenities to
                        build your dream home with ease.
                    </p>
                    <div className="row g-4 justify-content-center">
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card border-0 shadow-sm h-100">
                                <img src={logo1} className="card-img-top" alt="Amenities - Roads and Infrastructure" />
                                <div className="card-body text-center">
                                    <h4 className="fw-bold text-danger">🛣️ Infrastructure & Roads</h4>
                                    <p className="text-dark fw-bold mb-2">Wide 40 & 60 Ft BT Roads | Underground Drainage</p>
                                    <p className="text-secondary ">
                                        Every layout is designed with wide blacktop roads, perfect internal connectivity, and a
                                        strong drainage
                                        system. Each plot ensures accessibility, comfort, and long-term value for your
                                        investment.
                                    </p>
                                    <div className="mt-3">
                                        <Link to="tel:+918332911053"
                                            className="btn btn-warning me-2 px-4 py-2 fw-medium  rounded-pill shadow-sm">
                                            <i className="bi bi-telephone-fill me-2"></i>Call Us
                                        </Link>
                                        <Link to="https://wa.me/918332911053" target="_blank"
                                            className="btn btn-success px-4 py-2 fw-medium  rounded-pill shadow-sm">
                                            <i className="bi bi-whatsapp me-2"></i>WhatsApp
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card border-0 shadow-sm h-100">
                                <img src={logo2} className="card-img-top" alt="Amenities - Water and Power Supply" />
                                <div className="card-body text-center">
                                    <h4 className="fw-bold text-danger">💧 Utilities & Comfort</h4>
                                    <p className="text-dark fw-bold mb-2">24/7 Water Supply | Underground Electricity</p>
                                    <p className="text-secondary ">
                                        Our projects ensure a ready-to-live lifestyle with continuous water facility, concealed
                                        electric lines, and
                                        streetlights for a modern, safe, and peaceful neighborhood.
                                    </p>
                                    <div className="mt-3">
                                        <Link to="tel:+918332911053"
                                            className="btn btn-warning me-2 px-4 py-2 fw-medium  rounded-pill shadow-sm">
                                            <i className="bi bi-telephone-fill me-2"></i>Call Us
                                        </Link>
                                        <Link to="https://wa.me/918332911053" target="_blank"
                                            className="btn btn-success px-4 py-2 fw-medium  rounded-pill shadow-sm">
                                            <i className="bi bi-whatsapp me-2"></i>WhatsApp
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card border-0 shadow-sm h-100">
                                <img src={logo3} className="card-img-top" alt="Amenities - Green Spaces and Recreation" />
                                <div className="card-body text-center">
                                    <h4 className="fw-bold text-danger">🌳 Green Living & Recreation</h4>
                                    <p className="text-dark fw-bold mb-2">Kids Play Zone | Avenue Plantation | Jogging Track</p>
                                    <p className="text-secondary">
                                        Designed for families, our communities include lush green avenues, open spaces, and play
                                        areas for children.
                                        Perfect for a healthy and vibrant lifestyle surrounded by nature.
                                    </p>
                                    <div className="mt-3">
                                        <Link to="tel:+918332911053"
                                            className="btn btn-warning me-2 px-4 py-2 fw-medium  rounded-pill shadow-sm">
                                            <i className="bi bi-telephone-fill me-2"></i>Call Us
                                        </Link>
                                        <Link to="https://wa.me/918332911053" target="_blank"
                                            className="btn btn-success px-4 py-2 fw-medium  rounded-pill shadow-sm">
                                            <i className="bi bi-whatsapp me-2"></i>WhatsApp
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Projects/>
            <BankLoan/>
            <Aminities/>
        </>
    )
}

export default Home