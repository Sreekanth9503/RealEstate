import React from 'react'
import Projects from './Projects'
import BankLoan from './BankLoan'

const Proporties = () => {
    return (
        < >
            <section className='mt-5 pt-5'>
                < Projects />
            </section>
            <section class="py-5 amenities-section-modern">
                <div class="container">
                    <h2 class="fw-bold text-center mb-5 text-primary">
                        <i class="bi bi-tree-fill me-2 text-success"></i>Amenities That Define Modern Living
                    </h2>
                    <div class="row g-4 text-center">
                        <div class="col-md-4">
                            <div class="amenity-card-modern gradient-green">
                                <i class="bi bi-truck-front icon"></i>
                                <h5>Cement Roads</h5>
                                <p>Strong, durable roads ensuring smooth and long-lasting infrastructure.</p>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="amenity-card-modern gradient-blue">
                                <i class="bi bi-water icon"></i>
                                <h5>Water Pipeline</h5>
                                <p>Reliable water supply system ensuring 24x7 availability for all plots.</p>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="amenity-card-modern gradient-yellow">
                                <i class="bi bi-lightning-charge-fill icon"></i>
                                <h5> Electricity</h5>
                                <p>Modern power connections for clean, clutter-free streets.</p>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="amenity-card-modern gradient-green">
                                <i class="bi bi-tree-fill icon"></i>
                                <h5>Jogging Track</h5>
                                <p>Peaceful track surrounded by greenery to keep your mornings fresh.</p>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="amenity-card-modern gradient-pink">
                                <i class="bi bi-people-fill icon"></i>
                                <h5>Kids Play Area</h5>
                                <p>Safe and fun play zone designed to keep children active and happy.</p>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="amenity-card-modern gradient-purple">
                                <i class="bi bi-building icon"></i>
                                <h5>Drainage System</h5>
                                <p>Well-planned drainage ensuring a clean living environment.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <BankLoan/>
        </>
    )
}

export default Proporties