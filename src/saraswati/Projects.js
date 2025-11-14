import React from 'react'
import { Link } from 'react-router'

const Projects = () => {
    return (
        <>
            <section className="py-3 bg-light projects-overview">
                <div className="container text-center">
                    <h2 className="fw-bold fs-1 text-danger mb-4">🏡 Our Featured Projects</h2>
                    <p className="text-secondary fw-semibold fs-5 mb-3">
                        Explore our premium real estate developments designed to offer comfort, connectivity, and lasting value.
                    </p>
                    <div className="row justify-content-center p-5">
                        <div className="col-md-6 col-lg-6 mb-3">
                            <Link to="/saraswati" className="text-decoration-none text-dark card-link">
                                <div className="card project-card shadow-sm border-0 h-100">
                                    <div className="card-body text-start">
                                        <h4 className="fw-bold text-primary fs-3 mb-2">🌟 Vijaya Sarawswati Town</h4>
                                        <h5 className="text-danger fw-bold ">RERA - PP1190002501389</h5>
                                        <p className="text-dark fs-5 fw-medium mb-2">
                                            NMRDA Sanctioned RL Plots | MIHAN Touch | 80–90% Bank Loan
                                        </p>
                                        <p className="text-secondary mb-3">
                                            Strategically located near MIHAN, AIIMS, IIM & Metro. Enjoy top-className amenities like
                                            cement roads,
                                            underground electricity, and jogging tracks.
                                        </p>
                                        <span className="details-link fw-semibold">Click to view full details →</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="col-md-6 col-lg-6 mb-3">
                            <Link to="/arohan" className="text-decoration-none text-dark card-link">
                                <div className="card project-card shadow-sm border-0 h-100">
                                    <div className="card-body text-start">
                                        <h4 className="fw-bold text-primary fs-3 mb-2">🏙️ Arohan-Saraswati Town</h4>
                                        <h5 className="text-danger fw-bold ">RERA - PP1190002501240</h5>
                                        <p className="text-dark fs-5 fw-medium mb-2">
                                            5 Acres | Highway Touch | Prime Commercial & Residential Layout
                                        </p>
                                        <p className="text-secondary mb-3">
                                            Located near Samruddhi Circle, Godrej Forest Estate, and MIHAN Project — with NMRDA,
                                            RERA approvals &
                                            bank finance available.
                                        </p>
                                        <span className="details-link fw-semibold">Click to view full details →</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Projects