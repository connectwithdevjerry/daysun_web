// src/pages/Culture.js
import React from "react";
import PageLayout from "../components/PageLayout";
import { newsData } from "../data/newsData";

function Culture() {
  return <PageLayout data={newsData.culture} />;
}

export default Culture;
