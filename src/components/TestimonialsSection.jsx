import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// Icons
import { FaStar, FaArrowLeft, FaArrowRight } from "react-icons/fa";

// Images from your local folder
import client1 from "../assets/images/client1.jpg";
import client2 from "../assets/images/client2.jpg";
import client3 from "../assets/images/client3.jpg";
import client4 from "../assets/images/client4.jpg";

// Logos
import logo1 from "../assets/images/logos1.png";
import logo2 from "../assets/images/logos2.png";
import logo3 from "../assets/images/logos3.png";
import logo4 from "../assets/images/logos4.png";

const TestimonialsSection = () => {
  return (
    <section className="py-5 bg-dark text-light">
      <Container>
        <div className="text-center mb-5">
          <p className="text-secondary m-0">Client Success Stories</p>
          <h2 className="fw-bold">
            See How Our Clients Achieved Remarkable Results
          </h2>
        </div>

        {/* Navigation Buttons */}
        <div className="d-flex justify-content-center gap-3 mb-4">
          <div className="swiper-prev btn btn-outline-light rounded-circle">
            <FaArrowLeft />
          </div>
          <div className="swiper-next btn btn-outline-light rounded-circle">
            <FaArrowRight />
          </div>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".swiper-prev",
            nextEl: ".swiper-next",
          }}
          loop={true}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
        >
          {/* CARD 1 */}
          <SwiperSlide>
            <div className="testimonial-card p-4 rounded bg-black h-100">
              <div className="d-flex align-items-center mb-3">
                <img
                  src={client1}
                  alt=""
                  className="rounded-circle me-3"
                  width="55"
                  height="55"
                />
                <img src={logo1} alt="" height="35" />
              </div>

              <p className="fs-1 text-warning mb-2">“</p>

              <div className="text-warning mb-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="small text-light">
                Professional, knowledgeable, and always available.
                They gave us clear direction to drive our business forward.
              </p>

              <hr className="border-secondary" />

              <p className="fw-bold m-0">Courtney Henry</p>
              <p className="text-secondary small m-0">CEO of GreenTech</p>
            </div>
          </SwiperSlide>

          {/* CARD 2 */}
          <SwiperSlide>
            <div className="testimonial-card p-4 rounded bg-black h-100">
              <div className="d-flex align-items-center mb-3">
                <img
                  src={client2}
                  alt=""
                  className="rounded-circle me-3"
                  width="55"
                  height="55"
                />
                <img src={logo2} alt="" height="35" />
              </div>

              <p className="fs-1 text-warning mb-2">“</p>

              <div className="text-warning mb-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="small text-light">
                We benefited immensely from their deep industry knowledge
                and personalized consulting services.
              </p>

              <hr className="border-secondary" />

              <p className="fw-bold m-0">Wade Warren</p>
              <p className="text-secondary small m-0">
                Founder of Urban Ventures
              </p>
            </div>
          </SwiperSlide>

          {/* CARD 3 */}
          <SwiperSlide>
            <div className="testimonial-card p-4 rounded bg-black h-100">
              <div className="d-flex align-items-center mb-3">
                <img
                  src={client3}
                  alt=""
                  className="rounded-circle me-3"
                  width="55"
                  height="55"
                />
                <img src={logo3} alt="" height="35" />
              </div>

              <p className="fs-1 text-warning mb-2">“</p>

              <div className="text-warning mb-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="small text-light">
                Their team’s expertise helped us identify and capitalize
                on new market opportunities.
              </p>

              <hr className="border-secondary" />

              <p className="fw-bold m-0">Beasie Cooper</p>
              <p className="text-secondary small m-0">
                Managing Partner of Apex
              </p>
            </div>
          </SwiperSlide>

          {/* CARD 4 */}
          <SwiperSlide>
            <div className="testimonial-card p-4 rounded bg-black h-100">
              <div className="d-flex align-items-center mb-3">
                <img
                  src={client4}
                  alt=""
                  className="rounded-circle me-3"
                  width="55"
                  height="55"
                />
                <img src={logo4} alt="" height="35" />
              </div>

              <p className="fs-1 text-warning mb-2">“</p>

              <div className="text-warning mb-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="small text-light">
                Impressed with their ability to analyze challenges and
                provide actionable solutions.
              </p>

              <hr className="border-secondary" />

              <p className="fw-bold m-0">Leslie Alexander</p>
              <p className="text-secondary small m-0">
                Founder of NextGen Software
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
      </Container>
    </section>
  );
};

export default TestimonialsSection;
