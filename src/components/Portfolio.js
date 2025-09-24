import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import portfolioData from "../data/portfolioData";

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState(null);

  const openItem = (it) => {
    setItem(it);
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setItem(null);
  };

  return (
    <section id="portfolio" className="py-6">
      <div className="container">
        <h2 className="text-center mb-4">Portfolio</h2>
        <div className="row g-3">
          {portfolioData.map((p) => (
            <div className="col-6 col-md-4" key={p.id}>
              <div
                className="portfolio-card rounded overflow-hidden shadow-sm"
                onClick={() => openItem(p)}
                role="button"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="img-fluid w-100"
                  loading="lazy"
                />
                <div className="portfolio-overlay">
                  <h5 className="mb-0">{p.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal show={open} onHide={close} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{item?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {item && (
            <div>
              <img src={item.img} alt={item.title} className="img-fluid mb-3" />
              <p className="mb-0">{item.desc}</p>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </section>
  );
}
