// src/pages/Lifestyle.js
import React from "react";
import PageLayout from "../components/PageLayout";
import { newsData } from "../data/newsData";

function Lifestyle() {
  return <PageLayout data={newsData.lifestyle} />;
}

export default Lifestyle;
