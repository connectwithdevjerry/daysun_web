// src/components/PageLayout.js
import React from "react";
import HomeGrid from "./HomeGrid";
import WatchSection from "./WatchSection";
import EditorsPick from "./EditorsPick";
import SeeSection from "./SeeSection";
import ListenSection from "../pages/ListenSection";
export default function PageLayout({ data }) {
  return (
    <>
      {/* <HomeGrid data={data} /> */}
      {((data?.topLead && (data.topLead.image || data.topLead.title)) ||
        (Array.isArray(data?.rightPanel) && data.rightPanel.length > 0)) && (
        <HomeGrid data={data} />
      )}

      <HomeGrid data={data.homeGrid} />

      {data.watch && data.watch.length > 0 && (
        <WatchSection data={data.watch} />
      )}

      {data?.editorsPick && <EditorsPick data={data.editorsPick} />}

      <SeeSection data={data.see} />
      <ListenSection data={data.listen} />
    </>
  );
}
