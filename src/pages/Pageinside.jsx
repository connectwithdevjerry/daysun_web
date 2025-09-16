import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { newsData } from "../data/newsData";

export default function Pageinside({ articleKey = "article1" }) {
  const article = newsData[articleKey]; // pick which article to render

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Main Content */}
        <div className="col-md-10">
          {/* Title */}
          <h3 className="fw-bold">{article.title}</h3>

          {/* Author */}
          <p className="text-muted">{article.author}</p>

          {/* Featured Image */}
          <div className="mb-3">
            <img
              src={article.featuredImage.src}
              alt="Featured"
              className="img-fluid rounded"
            />
            <small className="text-muted d-block mt-1">
              {article.featuredImage.caption}
            </small>
          </div>

          {/* Article Text */}
          {article.paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          {/* Inline Article/Ad */}
          <div className="bg-light p-3 rounded mb-3">
            <h6 className="fw-bold">{article.inlineArticle.title}</h6>
            <img
              src={article.inlineArticle.image}
              alt="Inline Ad"
              className="img-fluid rounded"
            />
          </div>

          {/* Second Image */}
          <div className="mb-3">
            <img
              src={article.secondImage.src}
              alt="Zelenskyy"
              className="img-fluid rounded"
            />
            <small className="text-muted d-block mt-1">
              {article.secondImage.caption}
            </small>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-md-2">
          {/* Top Advertisement */}
          <div className="mb-3">
            <img
              src={article.sidebar.topAd}
              alt="Ad"
              className="img-fluid rounded"
            />
          </div>

          {/* Top Stories */}
          <div className="mb-4">
            <h5 className="fw-bold">Top stories</h5>
            {article.sidebar.topStories.map((story, i) => (
              <div key={i} className="d-flex mb-3">
                <img
                  src={story.image}
                  alt="story"
                  className="rounded me-2"
                  width="80"
                  height="80"
                />
                <p className="mb-0 small">{story.text}</p>
              </div>
            ))}
          </div>

          {/* Bottom Advertisement */}
          <div>
            <img
              src={article.sidebar.bottomAd}
              alt="Ad"
              className="img-fluid rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
