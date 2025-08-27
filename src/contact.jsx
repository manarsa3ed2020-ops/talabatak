import React from "react";

function Contact() {
  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">Contact Us</h2>
        <p className="text-muted mb-0">We’d love to hear from you. Reach out anytime.</p>
      </div>

      {/* Contact info cards */}
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm text-center p-4">
            <div className="mb-2">
              <i className="bi bi-envelope-fill fs-2 text-primary"></i>
            </div>
            <h6 className="fw-bold mb-1">Email</h6>
            <a href="mailto:foodstore@example.com" className="text-decoration-none">
              foodstore@example.com
            </a>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm text-center p-4">
            <div className="mb-2">
              <i className="bi bi-telephone-fill fs-2 text-success"></i>
            </div>
            <h6 className="fw-bold mb-1">Phone</h6>
            <a href="tel:+201055555555" className="text-decoration-none">
              +20 105 555 5555
            </a>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm text-center p-4">
            <div className="mb-2">
              <i className="bi bi-geo-alt-fill fs-2 text-danger"></i>
            </div>
            <h6 className="fw-bold mb-1">Address</h6>
            <p className="mb-0 text-muted">123 Food Street, Cairo, Egypt</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
