import React from 'react'
import logo from "./assets/logo.png"
import { Link } from 'react-router'
const Footer = () => {
  return (
    <>
      <footer className="pt-5 text-center pb-3">
        <div className="container">
          <div className="footer-info row">
            <div className="footer-logo col-md-3 mb-3">
              <img src={logo} className="mt-3" alt="" />
            </div>
            <div className="col-md-3 mb-3">
              <h5 className="fw-bold mb-3 text-uppercase text-danger">About Saraswati infra</h5>
              <p className="text-light px-2">
                <strong>Saraswati Infra</strong> is a trusted name in real estate development, delivering DTCP &
                RERA-approved residential layouts and premium open plots.
              </p>
            </div>
            <div className="col-md-3 mb-3">
              <div className="text-center">
                <h5 className="fw-bold mb-3 text-uppercase text-danger">Quick Links</h5>
                <Link to="/home" className="text-light text-decoration-none  py-1">🏠 Home</Link>
                <Link to="/properties" className="text-light text-decoration-none d-block py-1">🏡 Properties</Link>
                <Link to="/about" className="text-light text-decoration-none d-block py-1">ℹ️ AboutUs</Link>
                <Link to="/contact" className="text-light text-decoration-none d-block py-1">📞 Contact</Link>
              </div>
            </div>
            <div className=" col-md-3 mb-3">
              <h5 className="fw-bold mb-3 text-uppercase text-danger">Contact Us</h5>
              <p className="footer-contact text-light mb-1"><i className="bi bi-geo-alt-fill text-light me-2"></i>Flat number 202, Ganga
                Savitri Apartment near, Narendra Nagar, Nagpur 440015</p>
              <p className="footer-contact text-light mb-1"><i className="bi bi-telephone-fill me-2 text-light"></i> +91 91586 51589</p>
              <p className="footer-contact text-light mb-3"><i className="bi bi-envelope-fill me-2 text-light"></i>
                saraswatiinfra7@gmail.com
              </p>
              <div className="media-icons">
                <Link to="#" className="text-light me-3 fs-5"><i className="bi bi-facebook"></i></Link>
                <Link to="#" className="text-light me-3 fs-5"><i className="bi bi-youtube"></i></Link>
                <Link to="#" className="text-light me-3 fs-5"><i className="bi bi-instagram"></i></Link>
                <Link to="https://wa.me/918332911053" target="_blank" className="text-light me-3 fs-5">
                  <i className="bi bi-whatsapp"></i>
                </Link>
              </div>
            </div>
          </div>
          <div className="text-center text-light py-3 fs-5">
            &copy; <span className="text-light  fw-semibold">Saraswati infra</span>. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer