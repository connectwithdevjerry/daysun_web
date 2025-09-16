// src/pages/Vista.js
import React from "react";
import PageLayout from "../components/PageLayout";
import { newsData } from "../data/newsData";

function Watchlive() {
  return <PageLayout data={newsData.watchlive} />;
}

export default Watchlive;
