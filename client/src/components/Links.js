import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import colab from "../assets/colab-text.png";
import useAuth from "../hooks/useAuth";
import "../styles/links.scss";
import appStore from "../assets/download-app-store.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";

const Links = () => {
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();
  const [showLinks, setShowLinks] = useState(false);

  const toggleLinks = () => {
    setShowLinks(!showLinks);
  };

  return (
      <header className="header">
        <Link to="/" className="header-left links__link">
          <img
            src={colab}
            alt="colab text logo"
            className="header-left colab-text-logo"
          />
        </Link>
        <div className="header-right hidden md:flex">
          <div className="socials-container">
            <a href="https://instagram.com/">
              <FontAwesomeIcon
                icon={faInstagram}
                className="socials-container--icon"
              />
            </a>

            <a href="https://tiktok.com/">
              <FontAwesomeIcon
                icon={faTiktok}
                className="socials-container--icon"
              />
            </a>
          </div>
          <img
            src={appStore}
            alt="apple app store download"
            className="header-right__img"
          />
        </div>
      </header>      
  );
};

export default Links;
