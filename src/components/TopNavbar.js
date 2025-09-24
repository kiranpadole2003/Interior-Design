import React, { useContext, useEffect, useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaSun, FaMoon } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";
import "../App.css";

export default function TopNavbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`site-navbar shadow-sm ${
        scrolled ? "navbar-scrolled" : "navbar-top"
      }`}
    >
      <Container>
        <Navbar.Brand
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleScrollTo("home");
          }}
          className="brand text-white"
        >
          Interior<span className="accent">Art</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center">
            {["home", "about", "services", "portfolio", "testimonials", "contact"].map(
              (id) => (
                <Nav.Link
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(id);
                  }}
                  className="nav-link-custom"
                >
                  {id[0].toUpperCase() + id.slice(1)}
                </Nav.Link>
              )
            )}
            <Button
              variant="link"
              className="theme-toggle ms-2 text-white"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <FaMoon /> : <FaSun />}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
