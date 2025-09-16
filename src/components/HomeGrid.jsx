// import React from "react";
// import Lead from "./Lead";
// import RightGrid from "./RightGrid";

// export default function HomeGrid({ data }) {
//   return (
//     <section className="section   my-4">
//       <div className="container ">
//         <div className="row g-3 ">
//           <div className="col-12 col-lg-6">
//             <Lead lead={data.topLead} />
//           </div>
//           <div className="col-12 col-lg-6 ">
//             <RightGrid stories={data.rightPanel} />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import Lead from "./Lead";
import RightGrid from "./RightGrid";

export default function HomeGrid({ data }) {
  if (!data) return null; // nothing if no data

  const hasLead = !!data.topLead;
  const hasRightPanel = data.rightPanel && data.rightPanel.length > 0;

  if (!hasLead && !hasRightPanel) return null; // skip if both empty

  return (
    <section className="section my-4">
      <div className="container">
        <div className="row g-3">
          <div className="col-12 col-lg-6">
            {hasLead && <Lead lead={data.topLead} />}
          </div>
          <div className="col-12 col-lg-6">
            {hasRightPanel && <RightGrid stories={data.rightPanel} />}
          </div>
        </div>
      </div>
    </section>
  );
}
