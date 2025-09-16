import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const ListenSection = ({ data }) => {
  if (!data || !data.length) return null;

  return (
    <section
      style={{ backgroundColor: "#191979e3" }}
      className="py-4  border-top"
    >
      <Container fluidl>
        <h4 className="fw-bold text-white text-start mb-3">Listen</h4>
        <Row className="g-3">
          {data.map((item) => (
            <Col key={item.id} xs={6} md={2}>
              <div className="position-relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="img-fluid w-100"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default ListenSection;
