import React from "react";

export default function EditorsPick({ data = {} }) {
  // Safely destructure featured & smallCards from the data prop
  const { featured, smallCards = [] } = data;

  if (!featured) {
    return <p className="text-muted">No editor’s picks available.</p>;
  }

  return (
    <section className="section my-4">
      <div className="container">
        <h3 className="mb-3">Editor’s Pick</h3>
        <div className="row g-3">
          {/* Featured big card */}
          <div className="col-12 col-md-6">
            <div className="card">
              <img src={featured.img} alt={featured.title} />
              <div className="card-body">
                <span className="badge bg-secondary">{featured.tag}</span>
                <h5 className="mt-2">{featured.title}</h5>
                <p className="text-muted">{featured.description}</p>
              </div>
            </div>
          </div>

          {/* Small cards */}
          <div className="col-12 col-md-6">
            <div className="row  g-2">
              {smallCards.map((item, idx) => (
                <div key={idx} className="col-12 col-md-6">
                  <div className="d-flex flex-column gap-2 story-img aspect-16x9">
                    <img
                      src={item.img}
                      alt={item.title}
                      // style={{
                      //   width: "360px",
                      //   height: "170px",
                      //   objectFit: "cover",
                      // }}
                    />
                    <div>
                      <span className="badge bg-light text-dark">
                        {item.tag}
                      </span>
                      <h6 className="mt-1">{item.title}</h6>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
