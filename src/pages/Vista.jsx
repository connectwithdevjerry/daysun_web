// src/pages/Vista.js
import React from "react";
import PageLayout from "../components/PageLayout";
import { newsData } from "../data/newsData";

function Vista() {
  return <PageLayout data={newsData.vista} />;
}

export default Vista;
