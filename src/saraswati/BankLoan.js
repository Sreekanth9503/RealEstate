import React from 'react'
import { Link } from 'react-router'

const BankLoan = () => {
  return (
    <div>
        <section className="pb-3 bg-light text-center">
        <div className="container">
            <h2 className="fw-bold text-dark mb-3">💰 80–90% Bank Loan Available</h2>
            <p className="text-secondary fw-medium text-center mb-4">
                We partner with leading nationalized banks to make your dream of land ownership simple and stress-free.
                Enjoy flexible EMI options and low interest rates on approved plots.
            </p>
            <Link to="tel:+919158651589"
                className="btn btn-warning px-4 py-3 mb-3 fs-5 fw-semibold rounded-pill shadow-sm me-2">
                📞 Book a Site Visit
            </Link>
            <Link to="https://wa.me/919158651589" target="_blank"
                className="btn btn-success fs-5 px-4 py-3 mb-3 fw-semibold rounded-pill shadow-sm">
                💬 Chat on WhatsApp
            </Link>
        </div>
    </section>
    </div>
  )
}

export default BankLoan