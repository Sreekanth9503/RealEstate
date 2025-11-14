import React from 'react';
import logo1 from './assets/banner-img1.webp';
import logo2 from './assets/banner-img2.jpeg';
import logo3 from './assets/banner-img3.jpeg';
import logo4 from './assets/banner-img4.avif';
import { Link } from 'react-router';

const MainCarousel = () => {
    return (
        <div>
            <section id="hero">
                <div id="landCarousel" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active" data-bs-interval="4500">
                            <img src={logo1} className="d-block w-100" alt="Open green land for sale"/>
                                <div className="carousel-caption animate-text">
                                    <h1>Premium Land for Sale</h1>
                                    <p>Beautiful open plots surrounded by nature and city connectivity.</p>
                                    <Link to="/properties" className="btn btn-custom rounded-pill px-4 py-2 fw-medium btn-outline-light">View
                                        Properties</Link>
                                </div>
                        </div>
                        <div className="carousel-item" data-bs-interval="4500">
                            <img src={logo2} className="d-block w-100" alt="Open plot real estate"/>
                                <div className="carousel-caption animate-text">
                                    <h1>Invest in the Future</h1>
                                    <p>Plots located in fast-growing investment zones.</p>
                                    <Link to="/gallery" className="btn btn-custom rounded-pill  px-4 py-2 fw-medium btn-outline-light ">Explore
                                        Now</Link>
                                </div>
                        </div>
                        <div className="carousel-item" data-bs-interval="4500">
                            <img src={logo3} className="d-block w-100" alt="Open agricultural land"/>
                                <div className="carousel-caption animate-text">
                                    <h1>Build Your Dream</h1>
                                    <p>Choose your perfect land and start your new chapter today.</p>
                                    <Link to="/details" className="btn btn-custom rounded-pill fw-medium  px-4 py-2 btn-outline-light">Learn
                                        More</Link>
                                </div>
                        </div>
                        <div className="carousel-item" data-bs-interval="4500">
                            <img src={logo4} className="d-block w-100" alt="Open plot real estate"/>
                                <div className="carousel-caption animate-text">
                                    <h1>Ready to Construct Plots</h1>
                                    <p>Fully approved plots ready for registration and development.</p>
                                    <Link to="/contact" className="btn btn-custom rounded-pill  fw-medium px-4 py-2 btn-outline-light">Contact
                                        Us</Link>
                                </div>
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#landCarousel" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#landCarousel" data-bs-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </button>
                </div>
            </section>
        </div>
    )
}

export default MainCarousel