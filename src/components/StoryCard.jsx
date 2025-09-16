// import React from "react";

// export default function StoryCard({ story }) {
//   return (
//     <div className="story-img aspect-16x9">
//       <img src={story.image} alt={story.title} />
//       <span className="badge-topic-sub ">{story.category}</span>
//       <span className="play-btn" aria-hidden="true"></span>
//     </div>
//   );
// }

import React from "react";

export default function StoryCard({ story }) {
  if (!story) return null;

  return (
    <div className="story-img aspect-16x9">
      <img src={story.image} alt={story.title} />
      <span className="badge-topic-sub">{story.category}</span>
      <span className="play-btn" aria-hidden="true"></span>
    </div>
  );
}
