import React from 'react';
import img1 from './assets/gallery-img1.jpg';
import img2 from './assets/gallery-img2.jpg';
import img3 from './assets/gallery-img3.jpg';
import img4 from './assets/gallery-img4.jpg';
import img5 from './assets/image1.jpg';
import img6 from './assets/image2.jpg';
import img7 from './assets/image3.jpg';
import img8 from './assets/image4.jpg';
import img9 from './assets/image5.jpg';
import img10 from './assets/image6.jpg';
import video1 from './assets/video1.mp4';
import video2 from './assets/video2.mp4';
import video3 from './assets/video3.mp4';

const Gallery = () => {
  return (
    <>
        <section className="saraswati-hero text-light d-flex align-items-center justify-content-center">
        <div className="container text-center">
            <h1 className="fw-bold display-5 mb-3 animate-slide "> Our Gallery </h1>
            <p className=" mb-4 fw-medium fs-5 text-light animate-slide">A visual journey through our premium real estate
                developments.</p>
        </div>
    </section>
    <section className="py-5 project-gallery bg-light" id="images">
        <div className="container text-center">
            <h2 className="fw-bold text-danger fs-1 mb-4"> Saraswati Infra Development Gallery</h2>
            <p className="text-muted fw-semibold mb-5">
                Take a look at the latest development and surroundings of our <strong>Arohan–Saraswati Town</strong>
                project.
            </p>
            <div className="row g-4 justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img1} alt="Site Progress 1" className="img-fluid gallery-img"/>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img2} alt="Site Progress 1" className="img-fluid gallery-img"/>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img3} alt="Site Progress 1" className="img-fluid gallery-img"/>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img4} alt="Site Progress 1" className="img-fluid gallery-img"/>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img5} alt="Site Progress 1" className="img-fluid gallery-img"/>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img6} alt="Site Progress 2" className="img-fluid gallery-img"/>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img7} alt="Site Development View" className="img-fluid gallery-img"/>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img8} alt="Construction Progress" className="img-fluid gallery-img"/>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img9} alt="Development Area" className="img-fluid gallery-img"/>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="gallery-card">
                        <img src={img10} alt="Layout Progress" className="img-fluid gallery-img"/>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section className="py-5 bg-white project-videos" id="videos">
        <div className="container text-center">
            <h2 className="fw-bold text-danger fs-1 mb-4"> Saraswati Infra Development videos</h2>
            <p className="text-muted fw-semibold mb-5">
                Watch the latest site development updates, drone footage, and promotional videos showcasing
                the progress of <strong>Saraswati Infra’s</strong> premium township project.
            </p>
            <div className="row g-4 justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="video-card">
                        <div className="ratio ratio-16x9">
                            <video src={video1} controls autoplay></video>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="video-card">
                        <div className="ratio ratio-16x9">
                            <video src={video2} controls autoplay></video>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="video-card">
                        <div className="ratio ratio-16x9">
                            <video src={video3} controls autoplay></video>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Gallery