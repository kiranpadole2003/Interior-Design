import React from "react";
import { FaInstagram, FaFacebookF, FaPinterest } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="py-4 border-top">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="small">
          © {new Date().getFullYear()} InteriorArt — All rights reserved
        </div>
        <div className="social d-flex gap-3">
          <a href="#" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="#" aria-label="Facebook">
            <FaFacebookF />
          </a>
          <a href="#" aria-label="Pinterest">
            <FaPinterest />
          </a>
        </div>
      </div>
    </footer>
  );
}
