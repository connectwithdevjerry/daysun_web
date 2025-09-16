// src/pages/News.js
import React from "react";
import PageLayout from "../components/PageLayout";
import { newsData } from "../data/newsData";

function News() {
  return <PageLayout data={newsData.news} />;
}

export default News;
