import React from 'react'
import { Link } from 'react-router'

const Whatsapp = () => {
    return (
        <div>
            <Link to="https://wa.me/918332911053" target="_blank" className="whatsapp-float">
                <i className="bi bi-whatsapp"></i>
            </Link>
        </div>
    )
}

export default Whatsapp