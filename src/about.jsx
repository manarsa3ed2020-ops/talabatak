import React from 'react';

function About() {
  return (
    <div className="container py-5 animate__animated animate__fadeIn">
      <div className="text-center mb-5">
        <h2 className="fw-bold">About Us</h2>
        <p className="text-muted">Delicious food meets modern technology 🍕🍔🥗</p>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100   text-center p-4">
           
            <h5 className="fw-bold">Fresh & Tasty</h5>
            <p className="text-muted">
              We provide a wide variety of delicious food items fetched directly from our API, making shopping easy and fun.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100   text-center p-4">
           
            <h5 className="fw-bold">Powered by Tech</h5>
            <p className="text-muted">
              Built with React, Bootstrap, Animate.css, and React Router to give you a smooth and interactive experience.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100  text-center p-4">
           
            <h5 className="fw-bold">Our Passion</h5>
            <p className="text-muted">
              Our team loves food & technology. We aim to make online food shopping enjoyable for everyone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
