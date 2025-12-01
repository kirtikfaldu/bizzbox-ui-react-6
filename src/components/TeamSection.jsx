import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaTimes } from "react-icons/fa";

// Images (add yours here)
import user1 from "../assets/images/user1.jpg";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.jpg";
import user4 from "../assets/images/user4.jpg";
import user5 from "../assets/images/user5.jpg";
import user6 from "../assets/images/user6.jpg";
import user7 from "../assets/images/user7.jpg";
import user8 from "../assets/images/user8.jpg";

const team = [
  { img: user1, name: "Savannah Nguyen", role: "Marketing Manager" },
  { img: user2, name: "Albert Flores", role: "Finance Advisor" },
  { img: user3, name: "Arlene McCoy", role: "Junior Executive" },
  { img: user4, name: "Devon Lane", role: "Co-ordinator" },
  { img: user5, name: "Savannah Nguyen", role: "Group Manager" },
  { img: user6, name: "Albert Flores", role: "Lead Consultant" },
  { img: user7, name: "Arlene McCoy", role: "Account Executive" },
  { img: user8, name: "Devon Lane", role: "Customer Support" },
];

const TeamSection = () => {
  return (
    <section className="py-5 team-section">
      <Container>
        <h2 className="text-center mb-4 fw-bold">
          Meet Our <span className="highlight">Professional Team</span>
        </h2>

        <Row className="mt-4">
          {team.map((member, i) => (
            <Col key={i} lg={3} md={4} sm={6} xs={12} className="mb-4">
              <div className="team-card shadow-sm">
                <img src={member.img} alt={member.name} className="team-img" />

                <div className="team-info">
                  <div className="team-icons">
                    <FaFacebookF />
                    <FaLinkedinIn />
                    <FaWhatsapp />
                    <FaTimes />
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default TeamSection;
