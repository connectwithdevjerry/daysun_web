// src/pages/Features.js
import React from "react";
import PageLayout from "../components/PageLayout";
import { newsData } from "../data/newsData";

function Features() {
  return <PageLayout data={newsData.feature} />;
}

export default Features;
