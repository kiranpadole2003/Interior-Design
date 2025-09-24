import React, { useState, useEffect } from "react";
import hero1 from "../assets/hero-1.webp";
import hero2 from "../assets/hero-2.jpeg";
import hero3 from "../assets/hero-3.jpg"; // you can add more images here

const heroImages = [hero1, hero2, hero3]; // array of images

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Change background every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="hero d-flex align-items-center"
      style={{
        height: "100vh",
        backgroundImage: `url(${heroImages[currentIndex]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 1s ease-in-out", // smooth fade transition
        position: "relative",
      }}
    >
      {/* Overlay */}
      <div
        className="overlay"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
        }}
      ></div>

      <div className="container text-center text-white position-relative hero-content">
        <h1 className="display-5 fw-bold">
          Design spaces that tell your story
        </h1>
        <p className="lead mt-3">
          Elegant, functional interior design — tailored for modern living.
        </p>
        <div className="mt-4">
          <a className="btn btn-primary btn-lg me-3" href="#portfolio">
            View Portfolio
          </a>
          <a className="btn btn-outline-light btn-lg" href="#contact">
            Let's Talk
          </a>
        </div>
      </div>
    </section>
  );
}
