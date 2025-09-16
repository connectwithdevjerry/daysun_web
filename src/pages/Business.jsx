// src/pages/Business.js
import React from "react";
import PageLayout from "../components/PageLayout";
import { newsData } from "../data/newsData";

function Business() {
  return <PageLayout data={newsData.business} />;
}

export default Business;
