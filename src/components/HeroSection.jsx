import React from "react";
import { Container, Row, Col } from "react-bootstrap";

// Example logos (replace with your own)
import logo1 from "../assets/images/logo1.png";
import logo2 from "../assets/images/logo2.png";
import logo3 from "../assets/images/logo3.png";
import logo4 from "../assets/images/logo4.png";
import logo5 from "../assets/images/logo5.png";
import logo6 from "../assets/images/logo6.png";
import logo7 from "../assets/images/logo7.png";
import logo8 from "../assets/images/logo8.png";
import logo9 from "../assets/images/logo9.png";
import logo10 from "../assets/images/logo10.png";


const logos = [
  logo1, logo2, logo3, logo4, logo5,
  logo6, logo7, logo8, logo9, logo10
];

const HeroSection = () => {
  return (
    <section
      className="py-5"
      style={{ backgroundColor: "#fff8e9" }}
    >
      <Container className="text-center">

        {/* Breadcrumb */}
        <p className="text-muted small mb-2">
          Home / <span className="text-primary">About</span>
        </p>

        {/* Heading */}
        <h1 className="fw-bold display-5">
          Empowering Businesses with
        </h1>

        <h1 className="fw-bold display-5 text-primary">
          Strategic Solutions
        </h1>

        {/* Subtitle */}
        <p className="text-muted mt-3 mb-5">
          Discover our journey, values, and the people who drive our success.
        </p>

        {/* Logos Row */}
        <Row className="justify-content-center g-3 mt-4">
          {logos.map((logo, index) => (
            <Col key={index} xs="auto">
              <div
                className="icon-box p-3 rounded-4"
                style={{
                  background: "#ffffff",
                  boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
                  borderRadius: "20px",
                  transition: "0.3s",
                }}
              >
                <img
                  src={logo}
                  alt="logo"
                  height="40"
                  width="40"
                  style={{ objectFit: "contain" }}
                />
              </div>
            </Col>
          ))}
        </Row>

      </Container>
    </section>
  );
};

export default HeroSection;
