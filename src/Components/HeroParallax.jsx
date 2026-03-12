import React, { useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const HeroParallax = () => {

  useEffect(() => {

    const handleScroll = () => {

      const bg = document.querySelector(".hero-bg");
      const scrollY = window.scrollY;

      if (bg) {

        const move = scrollY * 0.4;
        const scale = 1 + scrollY * 0.0003;

        bg.style.transform = `translateY(${move}px) scale(${scale})`;

      }

    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  return (
    <div id="home" className="parallax-hero">

      <div className="hero-bg"></div>

      <div className="overlay">

        <Container>

          <Row className="justify-content-center align-items-center text-center">

            <Col lg={8}>

              <h1 className="hero-title">
                Welcome to GreenBin
              </h1>

              <p className="hero-subtitle">
                Manage e-waste, paper, and plastic responsibly for a greener future.
              </p>

              <Link to={'./form'}>
                <Button className="hero-btn p-3 fs-5">
                  Go Green
                </Button>
              </Link>

            </Col>

          </Row>

        </Container>

        <div className="scroll-indicator">
          <span>Scroll</span>
          <div className="arrow"></div>
        </div>

      </div>

    </div>
  );
};

export default HeroParallax;