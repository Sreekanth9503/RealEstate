import React from 'react';
import img1 from './assets/image1.jpg';
import img2 from './assets/image2.jpg';
import img3 from './assets/image3.jpg';
import img4 from './assets/image4.jpg';
import banner from './assets/banner-img4.avif';
import { Link } from 'react-router';

const Arohan = () => {
    return (
        <>
            {/* Hero Section */}
            <section
                className="about-hero"
                style={{ backgroundImage: `url(${banner})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
                <div className="overlay"></div>
                <div className="container position-relative text-center text-light">
                    <h1 className="fw-bold display-5 mb-3">Arohan-Saraswati Town</h1>
                    <p className="lead mb-4">
                        A Grand Commercial & Residential Layout Project Spread Across 5 Acres at Mouza-Kotewada.
                    </p>
                    <Link
                        to="assets/Arohan-Saraswati-Town-Layout.pdf"
                        download
                        className="btn btn-warning fw-semibold px-4 py-3 rounded-pill shadow pulse-btn"
                    >
                        <i className="bi bi-file-earmark-pdf-fill me-2"></i> Download Brochure
                    </Link>
                </div>
            </section>

            {/* About Section */}
            <section id="details" className="py-5 bg-light">
                <div className="container">
                    <div className="row align-items-center px-5">
                        <div className="col-lg-6">
                            <img
                                src={banner}
                                className="img-fluid w-100 h-100 rounded shadow-sm"
                                alt="Arohan-Saraswati Layout"
                            />
                        </div>
                        <div className="col-lg-6 px-5">
                            <h2 className="fw-bold text-dark mb-3">About Arohan-Saraswati Town</h2>
                            <h5 className="text-danger fw-bold">RERA - PP1190002501240</h5>
                            <p className="text-muted fs-5">
                                <strong>Arohan-Saraswati Town</strong> is a grand commercial-cum-residential layout spread
                                across <strong>5 Acres</strong> at Mouza-Kotewada.
                                The project features 45-meter (150 ft) highway touch plots with outstanding connectivity and
                                superior infrastructure.
                            </p>
                            <p className="text-secondary">
                                Strategically located near <strong>Samruddhi Circle, Godrej Forest Estate, AIIMS, IIM, Patanjali
                                    Food Park, and MIHAN Project</strong>,
                                it offers investors and families a perfect blend of lifestyle, convenience, and growth
                                potential.
                            </p>
                            <Link to="/contact" className="btn btn-success px-4 py-2 rounded-pill shadow-sm mt-3">
                                <i className="bi bi-calendar-event me-2"></i> Book Your Site Visit
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-5 bg-white project-gallery">
                <div className="container text-center">
                    <h2 className="fw-bold text-dark fs-1 mb-4">Arohan-Saraswati Town Gallery</h2>
                    <p className="text-muted fw-semibold mb-3">
                        Explore glimpses of our beautifully developed layout — designed with perfection, greenery, and
                        future-ready infrastructure.
                    </p>
                    <div className="row g-4">
                        {[img1, img2, img3, img4].map((img, index) => (
                            <div className="col-md-6 col-lg-3" key={index}>
                                <div className="gallery-card rounded mb-3">
                                    <img src={img} className="img-fluid gallery-img" alt={`Gallery ${index + 1}`} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Amenities Section */}
            <section className="py-5 amenities-modern-section text-center">
                <div className="container">
                    <h2 className="fw-bold text-dark mb-5">Amenities That Elevate Your Lifestyle</h2>
                    <div className="row g-4">
                        {[
                            { icon: 'bi-truck-front', title: 'Cement Roads', desc: 'Well-laid cement roads ensure smooth, long-lasting connectivity throughout the layout.' },
                            { icon: 'bi-lightning-charge-fill', title: 'Underground Electricity', desc: 'Safe, reliable, and neatly concealed power infrastructure for a clean environment.' },
                            { icon: 'bi-water', title: 'Water Pipeline', desc: '24×7 water connectivity through well-planned underground pipelines.' },
                            { icon: 'bi-tree-fill', title: 'Jogging & Green Track', desc: 'Beautiful jogging track surrounded by greenery for a refreshing lifestyle.' },
                            { icon: 'bi-people-fill', title: 'Children’s Play Zone', desc: 'Dedicated play area where children can play and grow safely within the community.' },
                            { icon: 'bi-building', title: 'Street Lighting & Drainage', desc: 'Modern drainage system and bright LED street lighting for convenience and safety.' }
                        ].map((item, i) => (
                            <div className="col-md-4 col-sm-6" key={i}>
                                <div className="amenity-box">
                                    <div className="icon-circle bg-light text-success">
                                        <i className={`bi ${item.icon}`}></i>
                                    </div>
                                    <h5 className="mt-3 fw-semibold">{item.title}</h5>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Location Section */}
            <section className="py-5 location-section text-light">
                <div className="container">
                    <h2 className="fw-bold text-center mb-5 text-white">
                        <i className="bi bi-geo-alt-fill me-2 text-warning"></i>Prime Location Highlights
                    </h2>
                    <div className="row g-4 text-center">
                        {[
                            { icon: 'bi-geo-alt-fill text-warning', name: 'Samruddhi Circle' },
                            { icon: 'bi-tree-fill text-success', name: 'Godrej Forest Estate' },
                            { icon: 'bi-hospital text-danger', name: 'AIIMS Nagpur (Nearby)' },
                            { icon: 'bi-mortarboard-fill text-info', name: 'IIM & ISKCON Temple' },
                            { icon: 'bi-shop text-warning', name: 'D-Mart & Gumgaon Market' },
                            { icon: 'bi-building text-primary', name: 'Patanjali Food Park & MIHAN Project' }
                        ].map((loc, index) => (
                            <div className="col-md-4" key={index}>
                                <div className="location-card">
                                    <div className="icon-box">
                                        <i className={`bi ${loc.icon}`}></i>
                                    </div>
                                    <h5>{loc.name}</h5>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-4">
                        <p className="fs-5 text-light">
                            🏢 Hingna Commercial Hub: 3–4 km | 🏥 National Cancer Institute: 2.5 km | 📌 6–7 km Before New
                            Nagpur Project
                        </p>
                    </div>
                </div>
            </section>

            {/* Approvals Section */}
            <section className="project-approvals-section py-5 text-center">
                <div className="container">
                    <h2 className="fw-bold text-uppercase text-gradient mb-3">
                        <i className="bi bi-patch-check-fill me-2"></i>Project Approvals & Loan Assistance
                    </h2>
                    <p className="text-light mb-5">
                        Arohan–Saraswati Town is a fully <strong>NMRDA Sanctioned</strong>, <strong>RERA Registered</strong>,
                        and <strong>RL Developed</strong> project with <strong>80–90% Bank Loan</strong> options available.
                    </p>
                    <div className="row g-4 justify-content-center">
                        {[
                            { icon: 'bi-patch-check-fill text-success', title: 'NMRDA Sanctioned', desc: 'Government-approved layout ensuring legal transparency.' },
                            { icon: 'bi-file-earmark-text-fill text-info', title: 'RERA Registered', desc: 'Compliant with RERA for buyer security and peace of mind.' },
                            { icon: 'bi-building-check text-warning', title: 'RL Development', desc: 'Ready-to-build plots with modern amenities and clear titles.' },
                            { icon: 'bi-bank text-danger', title: 'Bank Finance', desc: 'Avail 80–90% loan from top nationalized banks easily.' }
                        ].map((app, i) => (
                            <div className="col-md-3 col-sm-6" key={i}>
                                <div className="approval-glass">
                                    <i className={`bi ${app.icon} icon`}></i>
                                    <h5 className="fw-semibold mt-2">{app.title}</h5>
                                    <p>{app.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-5">
                        <h4 className="fw-bold text-light mb-3">Own Your Dream Property with Hassle-Free Finance</h4>
                        <p className="text-light mb-4">Flexible EMI options, minimal documentation, and quick approvals.</p>
                        <Link
                            to="tel:+919158651589"
                            className="btn btn-primary px-4 py-3 mb-3 fs-5 fw-semibold rounded-pill shadow-sm me-2"
                        >
                            📞 Book a Site Visit
                        </Link>
                        <Link
                            to="https://wa.me/919158651589"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-success fs-5 px-4 mb-3 py-3 fw-semibold rounded-pill shadow-sm"
                        >
                            💬 Chat on WhatsApp
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Arohan;
