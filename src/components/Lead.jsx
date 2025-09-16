// import React from "react";

// export default function Lead({ lead }) {
//   return (
//     <div className="">
//       <div className="lead-img aspect-3x2">
//         <img src={lead.image} alt={lead.title} />
//         <span className="badge-topic-sports">{lead.category}</span>
//         <span className="play-btn-lead" aria-hidden="true"></span>
//       </div>
//       <div className="mt-3">
//         {/* <div className="card-meta">{lead.category}</div> */}
//         <h5 className="fw-boldx text-start text-secondary">{lead.title}</h5>
//         <p className="text-secondary text-start smallx mb-0">{lead.excerpt}</p>
//       </div>
//     </div>
//   );
// }

import React from "react";

export default function Lead({ lead }) {
  if (!lead) return null;

  return (
    <div>
      <div className="lead-img aspect-3x2">
        <img src={lead.image} alt={lead.title} />
        <span className="badge-topic-sports">{lead.category}</span>
        <span className="play-btn-lead" aria-hidden="true"></span>
      </div>
      <div className="mt-3">
        <h5 className="fw-boldx text-start text-secondary">{lead.title}</h5>
        <p className="text-secondary text-start smallx mb-0">{lead.excerpt}</p>
      </div>
    </div>
  );
}
