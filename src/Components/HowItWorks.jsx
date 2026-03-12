import React, { useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const steps = [
    { title: "Schedule Pickup", description: "Select the type of waste (E-waste, Plastic, Paper) and schedule a pickup from your home." },
    { title: "Collection", description: "Our team collects your waste safely and ensures it is transported to recycling centers." },
    { title: "Recycling", description: "All collected waste is processed and recycled responsibly, reducing environmental harm." }
];

const HowItWorks = () => {

    useEffect(() => {
        const animateSteps = () => {
            const items = document.querySelectorAll(".hiw-step");
            items.forEach((item) => {
                const top = item.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if(top < windowHeight - 100 && top > -150){
                    item.classList.add("hiw-active");
                } else {
                    item.classList.remove("hiw-active");
                }
            });
        }

        window.addEventListener("scroll", animateSteps);
        animateSteps(); 

        return () => window.removeEventListener("scroll", animateSteps);
    }, []);

    return (
        <section className="how-it-works-new py-5">
            <Container>
                <h2 className="hiw-title hiw-step text-center mb-5">How GreenBin Works</h2>
                <Row>
                    {steps.map((step, index) => (
                        <Col md={4} key={index} className="hiw-step mb-4 hiw-card">
                            <Card className="hiw-card-inner text-center">
                                <Card.Body>
                                    <Card.Title>{step.title}</Card.Title>
                                    <Card.Text>{step.description}</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default HowItWorks;