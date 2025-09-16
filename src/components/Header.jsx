import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="my-gray-strip py-2 border-bottom d-sm-block d-none">
      <div className="container d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-4">
          <button className="btn p-0 text-white d-md-none" aria-label="menu">
            <span className="navbar-toggler-icon"></span>
          </button>
          {/* <div className="brand">
            <span className="me-1">daysun</span>
          </div> */}
          <div className="d-none d-lg-flex align-items-center gap-4 text-secondary">
            {/* <a href="#">
              <i class="fas fa-globe"></i> English{" "}
              <i class="fas fa-chevron-down"></i>
            </a> */}
            <div class="language-dropdown ms-0 zeroo">
              <a href="#">
                <i class="fas fa-globe"></i> English{" "}
                <i class="fas fa-chevron-down"></i>
              </a>
              <div class="dropdown-content">
                <a href="#" className="text-primary">
                  English
                </a>
                <a href="#">Farsi</a>
              </div>
            </div>

            <a href="#">
              <i class="fas fa-envelope"></i> Newsletters
            </a>
            <a href="#">
              <i class="fas fa-calendar"></i> Events
            </a>
            <a href="#">
              {" "}
              <Link to="/listen" className="text-whitex text-decoration-none">
                {" "}
                <i class="fas fa-microphone"></i> Listen
              </Link>
            </a>
            <a href="#">
              {" "}
              <i class="fas fa-play-circle"></i> Watch
            </a>
            <a href="#">
              <i class="fas fa-search"></i> Search
            </a>
          </div>
        </div>
        {/* <button className="watch-live">Watch Live</button> */}
      </div>
    </div>
  );
}
