import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaTimes } from "react-icons/fa";

// Import images
import dep1 from "../assets/images/dep1.jpg";
import dep2 from "../assets/images/dep2.jpg";
import dep3 from "../assets/images/dep3.jpg";
import dep4 from "../assets/images/dep4.jpg";

const departments = [
  {
    img: dep1,
    title: "Strategy & Operations",
    desc: "Our Strategy & Operations team focuses on helping businesses refine their goals, optimize processes, and execute strategic initiatives.",
  },
  {
    img: dep2,
    title: "Finance & Legal",
    desc: "Our Strategy & Operations team focuses on helping businesses refine their goals, optimize processes, and execute strategic initiatives.",
  },
  {
    img: dep3,
    title: "Marketing & Sales",
    desc: "Our Strategy & Operations team focuses on helping businesses refine their goals, optimize processes, and execute strategic initiatives.",
  },
  {
    img: dep4,
    title: "Technology & Innovation",
    desc: "Our Strategy & Operations team focuses on helping businesses refine their goals, optimize processes, and execute strategic initiatives.",
  },
];

const DepartmentsSection = () => {
  return (
    <section className="depart-section py-5">
      <Container>
        {/* Top Heading */}
        <p className="text-muted mb-1 fw-semibold">Our Departments</p>
        <h2 className="fw-bold section-title">
          Tailored Expertise for Every Need
        </h2>

        <Row className="mt-4">
          {departments.map((dept, index) => (
        <Col lg={6} md={6} sm={12} className="mb-4" key={index}>
        <div className="depart-card position-relative p-3 d-flex align-items-center">
      
          {/* SOCIAL ICONS AT TOP RIGHT */}
          <div className="depart-icons position-absolute top-0 end-0 p-2 d-flex">
            <FaFacebookF className="mx-2" />
            <FaLinkedinIn className="mx-2" />
            <FaWhatsapp className="mx-2" />
            <FaTimes className="mx-2" />
          </div>
      
          {/* LEFT IMAGE */}
          <img src={dept.img} alt="" className="depart-img me-3" />
      
          {/* TEXT */}
          <div className="flex-grow-1">
            <h5 className="depart-title">{dept.title}</h5>
            <p className="depart-desc">{dept.desc}</p>
          </div>
      
        </div>
      </Col>
      
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default DepartmentsSection;
