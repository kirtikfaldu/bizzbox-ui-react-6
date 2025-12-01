// src/components/Layout/Navbar.jsx
import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import logo from "../assets/images/logo.png"; // Figma se export karo

const Header = () => {
  return (
    <Navbar expand="lg" bg="white" fixed="top" className="shadow-sm py-3">
      <Container>
        {/* Brand Logo - Left */}
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <img src={logo} alt="BizzBox Logo" height="35" className="me-2" />
        </Navbar.Brand>

        {/* Mobile Toggle */}
        <Navbar.Toggle aria-controls="main-navbar" />

        {/* Navbar Links */}
        <Navbar.Collapse id="main-navbar">
          <Nav className="mx-auto align-items-lg-center text-center">
            <Nav.Link href="#home" className="mx-3 fw-semibold text-dark">
              Home
            </Nav.Link>
            <Nav.Link href="#services" className="mx-3 fw-semibold text-dark">
              Services
            </Nav.Link>
            <Nav.Link href="#about" className="mx-3 fw-semibold text-dark">
              About
            </Nav.Link>
            <Nav.Link href="#pricing" className="mx-3 fw-semibold text-dark">
              Pricing
            </Nav.Link>
            <Nav.Link href="#blogs" className="mx-3 fw-semibold text-dark">
              Blogs
            </Nav.Link>
            <Nav.Link href="#contact" className="mx-3 fw-semibold text-dark">
              Contact
            </Nav.Link>
          </Nav>

          {/* Right Button */}
          <Button
            variant="primary"
            className="ms-lg-3 px-4 py-2 fw-semibold rounded-pill"
          >
            Get Started
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
