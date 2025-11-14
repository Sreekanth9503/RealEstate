import React from 'react';
import logo from "./assets/logo.png";
import { Link } from 'react-router';
const Navbar = () => {
  return (
    <>
        <header className="hero">
        <nav className="navbar navbar-expand-lg fixed-top shadow-sm">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    <img src={logo} alt="Saraswati" className="logo"/>
                </Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                    aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                        <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                        <li className="nav-item"><Link className="nav-link " to="/details">Details</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/gallery">Gallery</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/proporties">Properties</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
                    </ul>
                    <div className="navbar-btn">
                        <Link to="tel:+918332911053" className="btn nav-call-btn text-dark fw-medium me-2 py-2 px-4 fs-5 shadow-sm">
                            <i className="bi bi-telephone-fill me-2"></i>Call Us
                        </Link>
                        <Link to="https://wa.me/918332911053" target="_blank"
                            className="btn nav-whatsapp-btn text-bg-success fw-medium px-4 py-2 fs-5 shadow-sm">
                            <i className="bi bi-whatsapp me-2"></i>WhatsApp
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    </header>
    </>
  )
}

export default Navbar