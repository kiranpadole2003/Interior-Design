import React, { useState, useContext } from "react";
import { Modal } from "react-bootstrap";
import portfolioData from "../data/portfolioData";
import { ThemeContext } from "../context/ThemeContext"; // import your theme context

export default function Portfolio() {
  const { theme } = useContext(ThemeContext); // get current theme
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState(null);
  const [mainImgIndex, setMainImgIndex] = useState(0);

  const openItem = (it) => {
    setItem(it);
    setMainImgIndex(0);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setItem(null);
    setMainImgIndex(0);
  };

  return (
    <section id="portfolio" className="py-6">
      <div className="container">
        <h2 className="text-center fw-bold mb-4 mt-5">Portfolio</h2>
        <div className="row g-3">
          {portfolioData.map((p) => (
            <div className="col-6 col-md-4" key={p.id}>
              <div
                className="portfolio-card rounded overflow-hidden shadow-sm"
                onClick={() => openItem(p)}
                role="button"
              >
                <img
                  src={p.imgs[0].src}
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

      {/* Modal */}
      <Modal
        show={open}
        onHide={close}
        size="md"
        centered
        dialogClassName="custom-portfolio-modal"
      >
        <Modal.Header
          closeButton
          className={theme === "dark" ? "bg-dark text-white" : "bg-white text-dark"}
        >
          <Modal.Title>{item?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body
          className={theme === "dark" ? "bg-dark text-white" : "bg-white text-dark"}
        >
          {item && (
            <>
              {/* Main Image */}
              <img
                src={item.imgs[mainImgIndex].src}
                alt={item.title}
                className="rounded mb-3"
                style={{
                  width: "100%",
                  height: "400px",
                  objectFit: "cover",
                  display: "block",
                }}
              />

              {/* Image Price & Description */}
              <div className="mb-3">
                <h5 className="fw-semibold">Price: {item.imgs[mainImgIndex].price}</h5>
                <p>{item.imgs[mainImgIndex].desc}</p>
              </div>

              {/* Thumbnails */}
              <div className="d-flex gap-2 flex-wrap">
                {item.imgs.map((img, idx) => (
                  <div key={idx} className="text-center">
                    <img
                      src={img.src}
                      alt={`${item.title} ${idx + 1}`}
                      className={`thumbnail-img rounded shadow-sm ${
                        idx === mainImgIndex ? "border border-primary" : ""
                      }`}
                      style={{
                        width: "100px",
                        height: "70px",
                        objectFit: "cover",
                        cursor: "pointer",
                        transition: "transform 0.3s, box-shadow 0.3s",
                      }}
                      onClick={() => setMainImgIndex(idx)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.1)";
                        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.1)";
                      }}
                    />
                    <small className="d-block mt-1">{img.price}</small>
                  </div>
                ))}
              </div>
            </>
          )}
        </Modal.Body>
      </Modal>

      <style jsx>{`
        .custom-portfolio-modal .modal-dialog {
          max-width: 600px;
        }
      `}</style>
    </section>
  );
}
