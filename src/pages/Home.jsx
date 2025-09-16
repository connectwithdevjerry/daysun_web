// src/pages/Home.js
import React from "react";
import PageLayout from "../components/PageLayout";
import { newsData } from "../data/newsData";

function Home() {
  return <PageLayout data={newsData.home} />;
}

export default Home;
