import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const CallToAction = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const section = document.querySelector('.cta-section');
            if (!section) return;

            const rect = section.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 100 && !visible) {
                setVisible(true);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); 

        return () => window.removeEventListener('scroll', handleScroll);
    }, [visible]);

    return (
        <section className="cta-section">
            <div className="cta-background">
                <div className={`overlay ${visible ? 'active' : ''}`}>
                    <Container>
                        <Row className="justify-content-center text-center">
                            <Col lg={8}>
                                <h2>Ready to Make a Difference?</h2>
                                <p>Join GreenBin today and help us recycle e-waste, plastic, and paper responsibly.</p>
                             
                            </Col>
                        </Row>
                    </Container>
                </div>
            </div>
        </section>
    );
}

export default CallToAction;