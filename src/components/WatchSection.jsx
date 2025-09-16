import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const WatchSection = ({ data = [] }) => {
  return (
    <section className="bg-dark text-white py-4">
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-bold">Watch</h4>
        </div>
        <Row>
          {data.length === 0 ? (
            <p className="text-muted">No videos available.</p>
          ) : (
            data.map((video, i) => (
              <Col md={4} key={i} className="mb-3">
                <Card className="bg-dark border-0 text-white">
                  <div className="position-relative">
                    <Card.Img src={video.img} alt={video.title} />
                    <span className="play-btn" aria-hidden="true"></span>
                    <span className="badge-topic-sub bg-dark text-white">
                      {video.tag}
                    </span>
                  </div>
                  <Card.Body className="px-0">
                    <Card.Text>{video.title}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
          <div className="endd text-end">
            <a href="#" className="text-white text-decoration-none ">
              All Videos <i className="fas fa-chevron-right"></i>
            </a>
          </div>
        </Row>
      </Container>
    </section>
  );
};

export default WatchSection;
