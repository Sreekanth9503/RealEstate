import React from 'react';
import img1 from './assets/gallery-img1.jpg'
import Aminities from './Aminities';
import { Link } from 'react-router';

const Details = () => {
    return (
        <>
            <section class="about-hero">
                <div class="overlay"></div>
                <div class="container position-relative">
                    <h1 class="fw-bold display-5 mb-3 animate-fade">About <span class="text-light">Saraswati infra</span></h1>
                    <p class="lead mb-4 animate-slide">
                        Building more than properties — we build trust, transparency, and timeless value for every homeowner.
                    </p>
                    <Link to="/properties" class="btn btn-outline-light px-4 py-2 fw-semibold rounded-pill animate-btn">
                        Discover More
                    </Link>
                </div>
            </section>
            <section id="who-we-are" class="bg-light about-section">
                <div class="container mt-5">
                    <div class="row align-items-center">
                        <div class="col-md-6 p-5">
                            <img src={img1} alt="Saraswati Infra Real Estate Team"
                                class="img-fluid h-75 p-5 rounded" />
                        </div>
                        <div class="col-md-6 p-2">
                            <h2 class="fw-bold text-danger mb-3">Who We Are</h2>
                            <p class="text-secondary">
                                At <span class="fw-semibold text-dark">Saraswati Infra</span>, we don’t just create layouts — we
                                create lasting
                                landmarks that enrich lives.
                                Our mission is to offer customers premium DTCP & RERA-approved plots that ensure safety,
                                transparency, and
                                long-term value.
                            </p>
                            <p class="text-secondary">
                                With years of experience in the real estate industry, <strong>Saraswati Infra</strong> has
                                developed a
                                reputation for trust and commitment.
                                Each of our projects is planned with precision, combining modern infrastructure, strategic
                                locations, and
                                nature-friendly environments to deliver true comfort and investment confidence.
                            </p>
                            <p class="text-secondary">
                                Every property from Saraswati Infra is carefully verified, legally approved, and supported by
                                clear
                                documentation —
                                because for us, your trust and peace of mind are the foundation of our success.
                            </p>
                            <p class="text-secondary">At Saraswati Infra, our vision goes beyond selling plots — we aim to build communities that inspire growth, harmony, and happiness.
                                Each project is designed with a focus on sustainability, offering well-planned infrastructure,
                                green surroundings, and essential amenities for modern living. We believe that owning land is not just about possession,
                                but about creating a legacy for generations to come.</p>
                            <Link to="/properties" class="btn btn-warning px-5 py-3 fw-bold mt-3 rounded-pill shadow-sm">
                                Discover Our Projects
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <section class="py-5 why-choose-section">
                <div class="container">
                    <h2 class="fw-bold text-center text-primary mb-5">
                        Why Choose <span class="text-danger">Saraswati infra</span>
                    </h2>
                    <div class="row text-center g-4">
                        <div class="col-md-3 col-sm-6">
                            <div class="choose-card p-4 shadow-sm rounded h-100">
                                <i class="bi bi-shield-check text-info fs-1 mb-3"></i>
                                <h5 class="fw-bold">Trust. Transparency. Truth.</h5>
                                <p class="text-muted ">
                                    At DreamHomes, we believe trust is earned, not claimed.
                                    Every project we offer is 100% verified, approved, and delivered with complete legal clarity
                                    —
                                    because your investment deserves honesty at every step.
                                </p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6">
                            <div class="choose-card p-4 shadow-sm rounded h-100">
                                <i class="bi bi-person-gear text-success fs-1 mb-3"></i>
                                <h5 class="fw-bold">Expert Guidance, Every Step</h5>
                                <p class="text-muted ">
                                    Our seasoned professionals bring years of real estate expertise to help you choose the right
                                    plot —
                                    one that matches your goals, budget, and long-term growth vision.
                                </p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6">
                            <div class="choose-card p-4 shadow-sm rounded h-100">
                                <i class="bi bi-building text-warning fs-1 mb-3"></i>
                                <h5 class="fw-bold">Premium Infrastructure</h5>
                                <p class="text-muted ">
                                    Each layout is designed for comfort and convenience —
                                    with wide blacktop roads, underground drainage, water supply, and power connections that
                                    ensure ready-to-build plots.
                                </p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6">
                            <div class="choose-card p-4 shadow-sm rounded h-100">
                                <i class="bi bi-heart-fill text-danger fs-1 mb-3"></i>
                                <h5 class="fw-bold">Customer First, Always</h5>
                                <p class="text-muted ">
                                    We value relationships over transactions.
                                    With dedicated post-sale support and transparent communication, we ensure your journey to
                                    land ownership is smooth and rewarding.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Aminities/>
        </>
    )
}

export default Details