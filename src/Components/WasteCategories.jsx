import React, { useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import eWaste from "../assets/images/e-waste.jpg"
import plastic from "../assets/images/plastic-waste.jpg"
import paper from "../assets/images/paper-waste.jpg"

const categories = [
  {
    title: "E-Waste",
    description: "Electronic waste like old phones, computers, and batteries can be harmful if not recycled properly.",
    img: eWaste
  },
  {
    title: "Plastic",
    description: "Plastic waste pollutes land and water. GreenBin helps you recycle plastic responsibly.",
    img: plastic
  },
  {
    title: "Paper",
    description: "Paper waste contributes to deforestation. Recycle with GreenBin to protect trees.",
    img: paper
  }
];

const WasteCategories = () => {

useEffect(() => {

  const reveal = () => {

    const elements = document.querySelectorAll(".category-reveal");

    elements.forEach((el) => {

      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const elementVisible = 150; 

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
    <section className="waste-categories py-5 category-reveal">

      <Container>

        <h2 className="text-center mb-5 reveal-title">
          Waste Categories
        </h2>

        <Row>

          {categories.map((cat, index) => (

            <Col md={4} key={index} className={`mb-4 reveal-card card-${index}`}>

              <Card className="h-100 category-card">

                <Card.Img variant="top" src={cat.img} />

                <Card.Body>

                  <Card.Title>{cat.title}</Card.Title>

                  <Card.Text>{cat.description}</Card.Text>

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>

      </Container>

    </section>
  );
}

export default WasteCategories;