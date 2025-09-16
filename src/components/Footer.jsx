import { NavLink } from "react-router-dom";
import React from "react";

export default function Footer() {
  return (
    <div className="container">
      <div className="rowp">
        <div className="col-md-12 col-10 bg-primaryp ">
          <ul className="ull mt-3 list-unstyled d-flex justify-content-md-start flex-wrap justify-content-center text-dark">
            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                Home
              </NavLink>
            </li>
            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                News
              </NavLink>
            </li>
            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                Community
              </NavLink>
            </li>
            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                Feature
              </NavLink>
            </li>
            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                Lifestyle
              </NavLink>
            </li>

            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                Culture
              </NavLink>
            </li>
            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                Business
              </NavLink>
            </li>
            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                Vista
              </NavLink>
            </li>
            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                About
              </NavLink>
            </li>
            <li className="li">
              <NavLink className="me-3 text-decoration-none text-dark">
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="col-md-12 col-9 footter d-flex gap-3 mt-3">
          <i class="fab fa-youtube youtube-icon"></i>

          <i class="fab fa-facebook-f facebook-icon"></i>
          <i class="fab fa-twitter x-icon"></i>

          <i class="fab fa-tiktok tiktok-icon"></i>

          <i class="fab fa-instagram instagram-icon"></i>
          <i class="fab fa-linkedin linkedin-icon"></i>
          <i class="fab fa-whatsapp whatsapp-icon"></i>
        </div>
        <address className="text-secondary mt-3">
          Copyright @ daysun 2025
        </address>
      </div>
    </div>
  );
}
