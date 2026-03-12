import React, { useEffect, useRef } from "react";
import { Container } from "react-bootstrap";
import { FaLeaf, FaBolt, FaCheckCircle, FaRecycle, FaHandsHelping, FaShieldAlt } from "react-icons/fa";

const features = [
  { title: "Eco-Friendly", description: "All waste is recycled responsibly.", icon: <FaLeaf /> },
  { title: "Easy to Use", description: "Schedule pickups from home effortlessly.", icon: <FaBolt /> },
  { title: "Fast Service", description: "Quick collection and responsible recycling.", icon: <FaCheckCircle /> },
  { title: "Recycle Assistance", description: "Helping communities recycle effectively.", icon: <FaRecycle /> },
  { title: "Community Support", description: "Engaging people for a cleaner planet.", icon: <FaHandsHelping /> },
  { title: "Secure Process", description: "Safe handling of all types of waste.", icon: <FaShieldAlt /> },
];

const Features = () => {
  const containerRef = useRef();

  useEffect(() => {
    const revealCards = () => {
      const cards = document.querySelectorAll(".feature-card-slider");
      const windowHeight = window.innerHeight;

      cards.forEach((card) => {
        const top = card.getBoundingClientRect().top;
        if (top < windowHeight - 100 && top > -100) {
          card.classList.add("active");
        } else {
          card.classList.remove("active");
        }
      });
    };

    window.addEventListener("scroll", revealCards);
    revealCards();

    return () => window.removeEventListener("scroll", revealCards);
  }, []);

  const infiniteFeatures = [...features, ...features];

  return (
    <section id="about" className="features-new">
      <Container>
        <h2 className="text-center mb-5">Features of GreenBin</h2>
        <div className="features-container" ref={containerRef}>
          {infiniteFeatures.map((feature, idx) => (
            <div key={idx} className="feature-card-slider reveal-card">
              <div className="feature-card-inner">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Features;