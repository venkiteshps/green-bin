import React, { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const AwarenessParallax = () => {

  useEffect(() => {
    const reveal = () => {
      const elements = document.querySelectorAll(".awareness-reveal");
      elements.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible && elementTop > -150) {
          el.classList.add("active");
        } else {
          el.classList.remove("active");
        }
      });
    };

    window.addEventListener("scroll", reveal);
    reveal();

    return () => {
      window.removeEventListener("scroll", reveal);
    };
  }, []);

  return (
    <section id='services' className="parallax-awareness py-5">
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <h2 className="awareness-title awareness-reveal">
              Be the Change for a Cleaner Planet
            </h2>
            <p className="awareness-text awareness-reveal">
              Recycling and proper waste management start with small steps at home. 
              Every piece of e-waste, plastic, and paper you recycle helps protect our environment.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AwarenessParallax;