import React from 'react'
import ContactForm from './ContactForm'

const Contact = () => {
    return (
        <>
            <section className="contact-header mt-2">
                <h1 className="fw-bold text-light mb-3 animate-fade">Get in Touch with DreamHomes</h1>
                <p className="lead text-light animate-slide">We’d love to hear from you! Let’s make your dream property a reality.</p>
            </section>
            <ContactForm/>
            <form/>
        </>
    )
}

export default Contact