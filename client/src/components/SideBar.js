import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaSignOutAlt } from "react-icons/fa";
import colabLogo from "../assets/CoLab-logo.png";
import colabTextTransparent from "../assets/colab-text-transparent.png";

const SideBar = ({
  showActiveProjects,
  setShowNewCollabs,
  setShowActiveProjects,
  showNewCollabs,
  handleLogout,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="lg:hidden">
        <button onClick={toggleSidebar} className= {`text-myPurple p-2 `} >  
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex flex-col items-center justify-center text-white">
          <button
            color="purple"
            bg="purple"
            onClick={toggleSidebar}
            className="absolute top-4 right-4 text-myPurple"
          >
            <FaTimes size={24} />
          </button>
          <nav className="flex flex-col items-center space-y-6 text-lg">
            <Link to="/dashboard" className="block p-4">
              <div className="flex items-center justify-center">
                <img src={colabLogo} alt="logo folder" className="w-12 h-12" />
                <img
                  src={colabTextTransparent}
                  alt="logo text"
                  className="w-32 h-12"
                />
              </div>
            </Link>
            <button
              className={`block w-full text-left px-4 py-2 rounded-lg ${
                showActiveProjects ? "bg-indigo-600" : "hover:bg-indigo-500"
              }`}
              onClick={() => {
                setShowNewCollabs(false);
                setShowActiveProjects(true);
                toggleSidebar();
              }}
            >
              Dashboard
            </button>
            <button
              className={`block w-full text-left px-4 py-2 rounded-lg ${
                showNewCollabs ? "bg-indigo-600" : "hover:bg-indigo-500"
              }`}
              onClick={() => {
                setShowActiveProjects(false);
                setShowNewCollabs(true);
                toggleSidebar();
              }}
            >
              New Collabs
            </button>
            <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-indigo-500">
              Invites
            </button>
            <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-indigo-500">
              Settings
            </button>
            <button
              className="block w-full text-left px-4 py-2 rounded-lg hover:bg-red-500"
              onClick={handleLogout}
            >
              <FaSignOutAlt className="inline mr-2" />
              Logout
            </button>
          </nav>
        </div>
      )}

      <div className="hidden lg:block bg-gray-800 text-white h-full fixed lg:relative lg:w-64">
        <Link to="/dashboard" className="block p-4">
          <div className="flex items-center justify-center">
            <img src={colabLogo} alt="logo folder" className="w-12 h-12" />
            <img
              src={colabTextTransparent}
              alt="logo text"
              className="w-32 h-12"
            />
          </div>
        </Link>
        <nav className="mt-4">
          <ul className="space-y-2">
            <li>
              <button
                className={`block w-full text-left px-4 py-2 rounded-lg ${
                  showActiveProjects ? "bg-indigo-600" : "hover:bg-indigo-500"
                }`}
                onClick={() => {
                  setShowNewCollabs(false);
                  setShowActiveProjects(true);
                }}
              >
                Dashboard
              </button>
            </li>
            <li>
              <button
                className={`block w-full text-left px-4 py-2 rounded-lg ${
                  showNewCollabs ? "bg-indigo-600" : "hover:bg-indigo-500"
                }`}
                onClick={() => {
                  setShowActiveProjects(false);
                  setShowNewCollabs(true);
                }}
              >
                New Collabs
              </button>
            </li>
            <li>
              <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-indigo-500">
                Invites
              </button>
            </li>
            <li>
              <button className="block w-full text-left px-4 py-2 rounded-lg hover:bg-indigo-500">
                Settings
              </button>
            </li>
            <li>
              <button
                className="block w-full text-left px-4 py-2 rounded-lg hover:bg-red-500"
                onClick={handleLogout}
              >
                <FaSignOutAlt className="inline mr-2" />
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default SideBar;