// src/pages/Communuty.js
import React from "react";
import PageLayout from "../components/PageLayout";
import { newsData } from "../data/newsData";

function Community() {
  return <PageLayout data={newsData.community} />;
}

export default Community;
