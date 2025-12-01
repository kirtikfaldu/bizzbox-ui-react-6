import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import icon1 from "../assets/images/icon (1).png";
import icon2 from "../assets/images/icon (2).png";
import icon3 from "../assets/images/icon (3).png";
import icon4 from "../assets/images/icon (4).png";

const CounterSection = () => {
  return (
    <section className="py-5 bg-dark text-white">
      <Container>
        <Row className="text-center">

          <Col md={3}>
            <img src={icon1} alt="Projects" className="mb-2" />
            <p className="fw-bold">Projects</p>
          </Col>

          <Col md={3}>
            <img src={icon2} alt="Clients" className="mb-2" />
            <p className="fw-bold">Clients</p>
          </Col>

          <Col md={3}>
            <img src={icon3} alt="Meetings" className="mb-2" />
            <p className="fw-bold">Meetings</p>
          </Col>

          <Col md={3}>
            <img src={icon4} alt="Awards" className="mb-2" />
            <p className="fw-bold">Awards</p>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default CounterSection;
