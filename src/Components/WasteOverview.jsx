import { Container, Row, Col } from "react-bootstrap";
import { useEffect } from "react";

const WasteOverview = () => {

  useEffect(() => {

    const reveal = () => {
      const elements = document.querySelectorAll(".reveal");

      elements.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 120;

        if (elementTop < windowHeight - elementVisible && elementTop > -150) {
          el.classList.add("active");
        } else {
          el.classList.remove("active");
        }
      });
    };

    window.addEventListener("scroll", reveal);

    reveal();

    return () => window.removeEventListener("scroll", reveal);

  }, []);

  return (
    <section id="awareness" className="waste-overview py-5">

      <Container>

        <Row className="justify-content-center text-center">

          <Col lg={8}>

            <h2 className="reveal reveal-delay-1">
              Why Waste Management Matters
            </h2>

            <p className="reveal reveal-delay-2">
              Improper disposal of waste like e-waste, plastics, and paper harms
              the environment and contributes to pollution. GreenBin helps you
              responsibly manage waste from your home, making our cities cleaner
              and protecting our planet.
            </p>

          </Col>

        </Row>

      </Container>

    </section>
  );
};

export default WasteOverview;