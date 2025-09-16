// import React from "react";
// import StoryCard from "./StoryCard";

// export default function RightGrid({ stories }) {
//   return (
//     <div className="row g-3">
//       {stories.map((s) => (
//         <div key={s.id} className="col-12 col-sm-6">
//           <StoryCard story={s} />
//           <div className="mt-2">
//             {/* <div className="card-meta">{s.category}</div> */}
//             <p className="card-titlecx text-start text-secondary">{s.title}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

import React from "react";
import StoryCard from "./StoryCard";

export default function RightGrid({ stories }) {
  if (!stories || stories.length === 0) return null;

  return (
    <div className="row g-3">
      {stories.map((s) => (
        <div key={s.id} className="col-12 col-sm-6">
          <StoryCard story={s} />
          <div className="mt-2">
            <p className="card-titlecx text-start text-secondary">{s.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
