import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const impacts = [
    { title: "Waste Recycled", value: 1200, unit: "kg" },
    { title: "Trees Saved", value: 50, unit: "+" },
    { title: "CO₂ Reduced", value: 900, unit: "kg" }
];

const EnvironmentalImpact = () => {
    const [counts, setCounts] = useState(impacts.map(() => 0));
    const [animated, setAnimated] = useState(false); 
    const [visible, setVisible] = useState(false);  
    useEffect(() => {
        const handleScroll = () => {
            const section = document.querySelector(".env-impact-section");
            if (!section) return;

            const rect = section.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 100 && !visible) {
                setVisible(true);
            }

            if (rect.top < windowHeight - 100 && !animated) {
                setAnimated(true);

                impacts.forEach((impact, idx) => {
                    const step = Math.ceil(impact.value / 100);
                    const interval = setInterval(() => {
                        setCounts(prev => {
                            const next = [...prev];
                            if (next[idx] < impact.value) next[idx] += step;
                            if (next[idx] > impact.value) next[idx] = impact.value;
                            return next;
                        });
                    }, 20);

                    setTimeout(() => clearInterval(interval), 2200); 
                });
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); 

        return () => window.removeEventListener("scroll", handleScroll);
    }, [animated, visible]);

    return (
        <section className="env-impact-section">
            <div className="env-overlay">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={8} className="text-center">
                            <h2 className={`env-impact-title ${visible ? 'active' : ''}`}>
                                Environmental Impact of GreenBin
                            </h2>
                        </Col>
                    </Row>
                    <Row className="justify-content-center text-center">
                        {impacts.map((impact, idx) => (
                            <Col md={4} key={idx} className="mb-4">
                                <div className={`env-impact-card ${visible ? 'active' : ''}`}>
                                    <h3>{counts[idx]}{impact.unit}</h3>
                                    <p>{impact.title}</p>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </div>
        </section>
    );
}

export default EnvironmentalImpact;