// import React from "react";
// import { Container, Row, Col, Card } from "react-bootstrap";

// const SeeSection = ({ data }) => {
//   if (!data || !data.length) return null; // avoid crash if empty

//   return (
//     <section className="bg-dark text-white py-4">
//       <Container>
//         <h4 className="fw-bold text-start mb-3">See</h4>
//         <Row>
//           {data.map((c, i) => (
//             <Col md={3} key={i} className="mb-3">
//               <Card className="bg-dark border-0 text-white">
//                 <div className="position-relative">
//                   <Card.Img src={c.img} alt={c.title} className="long-img" />
//                   <span className="play-btn me-3" aria-hidden="true"></span>
//                 </div>
//                 <Card.Body className="px-0">
//                   <Card.Text className="small">{c.title}</Card.Text>
//                 </Card.Body>
//               </Card>
//             </Col>
//           ))}
//         </Row>
//       </Container>
//     </section>
//   );
// };

// export default SeeSection;

import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { useLocation } from "react-router-dom";

const SeeSection = ({ data }) => {
  const location = useLocation();
  const isHome = location.pathname === "/"; // check if current route is home

  if (!data || !data.length) return null; // avoid crash if empty

  return (
    <section
      className="text-white py-4"
      style={{
        background: isHome ? "#212529" : "#191979da", // keep default bg on home, else blue
      }}
    >
      <Container>
        <h4 className="fw-bold text-start mb-3">See</h4>
        <Row>
          {data.map((c, i) => (
            <Col md={3} key={i} className="mb-3">
              <Card
                className="bg-dark border-0 text-white"
                style={{ background: isHome ? "" : "#191979" }}
              >
                <div className="position-relative">
                  <Card.Img src={c.img} alt={c.title} className="long-img" />
                  <span className="play-btn me-3" aria-hidden="true"></span>
                </div>
                <Card.Body className="px-0">
                  <Card.Text className="small">{c.title}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default SeeSection;
