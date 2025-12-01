import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import teamImg from "../assets/images/join-our-team.png"; // your uploaded image

const JoinOurTeamSection = () => {
  return (
    <section className="join-team-section py-5">
      <Container>
        <div className="join-box px-4 px-md-5 py-5">
          <Row className="align-items-center">
            
            {/* Left Content */}
            <Col lg={6} md={6}>
              <h2 className="fw-bold text-dark mb-3">
                Join Our Dynamic Team of Experts
              </h2>

              <p className="text-muted mb-4">
                Ready to join our team? We are constantly looking for driven, 
                innovative professionals who are eager to contribute to our mission. 
                We look forward to welcoming you to our growing team.
              </p>

              <div className="d-flex email-input-wrap">
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  className="email-input"
                />
                <Button className="send-btn">Send</Button>
              </div>
            </Col>

            {/* Right Image */}
            <Col lg={6} md={6} className="text-center mt-4 mt-md-0">
              <div className="image-wrapper">
                <img src={teamImg} alt="Team" className="team-image" />
              </div>
            </Col>

          </Row>
        </div>
      </Container>
    </section>
  );
};

export default JoinOurTeamSection;
