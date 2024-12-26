import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  faBell,
  faSearch,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useAuth from "../hooks/useAuth";
import AuthContext from "../context/AuthProvider";
import "../styles/header.scss";
import useFetchUserAndProjects from "../hooks/useFetchUserAndProjects";
import Spinner from "./Spinner";

const Header = () => {
  const { user, loading } = useFetchUserAndProjects();
  const { auth, setAuth } = useAuth(AuthContext);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleSignOut = () => {
    setAuth({});
    localStorage.clear();
    console.log("User signed out:", localStorage);
    console.log("Auth Cleared", auth);
    navigate("/", { replace: true });
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (loading) {
    return <Spinner />;
  }

  return (
    <header className="header">
      {user?.hasUpdatedProfile ? (
        <>
          <div className="header-left">
            <div className="header-left__search">
              <input
                type="text"
                placeholder="Search..."
                className="header-left__search-input"
              />
              <FontAwesomeIcon icon={faSearch} className="header-left__search-icon" />
            </div>
          </div>

          <div className="header-right">
            <FontAwesomeIcon icon={faBell} className="header-right__icon" />
            <div className="relative" ref={dropdownRef}>
              <button onClick={toggleDropdown} className="header-right__icon">
                {user?.avatar ? (
                  <img
                    className="header-right__avatar"
                    src={user.avatar}
                    alt="profile"
                  />
                ) : (
                  <FontAwesomeIcon icon={faUserCircle} />
                )}
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
                  <nav className="flex flex-col items-start p-4 space-y-4 text-lg">
                    <Link to="/dashboard" onClick={toggleDropdown} className="dropdown-link">Dashboard</Link>
                    <Link to="/upcoming" onClick={toggleDropdown} className="dropdown-link">Upcoming Collabs</Link>
                    <Link to="/changepassword" onClick={toggleDropdown} className="dropdown-link">Change Password</Link>
                    <Link to="/updateprofile" onClick={toggleDropdown} className="dropdown-link">Update Profile</Link>
                    <button
                      onClick={handleSignOut}
                      className="form__btn-dotted w-full text-left"
                    >
                      Sign Out
                    </button>
                  </nav>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          <h2 className="header-left__greeting">
            Welcome, {user?.firstName}. 👋
          </h2>

          <p className="register__text register__text--subtle">
            <Link
              to="/updateprofile"
              className="register__text register__text--subtle text--underline"
            >
              Please update your profile!
            </Link>
          </p>
        </>
      )}
    </header>
  );
};

export default Header;
