import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import useAuth from "../hooks/useAuth";
import AuthContext from "../context/AuthProvider";
import ProjectModal from "./ProjectModal";
import NewCollabs from "./NewCollabs";
import ActiveProjects from "./ActiveProjects";
import CreateProjectModal from "./CreateProjectModal";
import Header from "../components/Header";
import Spinner from "../components/Spinner";
import { disableBodyScroll, enableBodyScroll } from "body-scroll-lock";
import "../styles/dashboard.scss";
import "../styles/sidebar.scss";
import useFetchUserAndProjects from "../hooks/useFetchUserAndProjects";
import SideBar from "../components/SideBar";

const BUTTON_WRAPPER_STYLES = {
  position: "relative",
  zIndex: 1,
};

const OVERLAY_STYLES = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, .7)",
  zIndex: 100,
};

const Dashboard = () => {
  const { user, currentProjects, loading } = useFetchUserAndProjects();
  const { auth, setAuth } = useAuth(AuthContext);
  const navigate = useNavigate();

  // Open Modals
  const [showModal, setShowModal] = useState(false);
  const [projectModal, setProjectModal] = useState({});
  const [showCreateProjectModal, setShowCreateProjectModal] = useState(false);
  const [showActiveProjects, setShowActiveProjects] = useState(true);
  const [showNewCollabs, setShowNewCollabs] = useState(false);

  // Disable Body Scroll when Modal is open
  showModal ? disableBodyScroll(document) : enableBodyScroll(document);

  const expandProject = (project) => {
    setProjectModal(project);
    setShowModal(true);
  };

  const handleLogout = () => {
    setAuth({});
    localStorage.removeItem("auth");
    navigate("/login");
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="dashboard">
      <div className="hidden lg:block">
        <SideBar
          showActiveProjects={showActiveProjects}
          setShowNewCollabs={setShowNewCollabs}
          setShowActiveProjects={setShowActiveProjects}
          showNewCollabs={showNewCollabs}
          handleLogout={handleLogout}
        />
      </div>
      <div className="dashboard-container-right">        
      {user?.hasUpdatedProfile ? (
          <Header
            user={user}
            setShowCreateProjectModal={setShowCreateProjectModal}
            showActiveProjects={showActiveProjects}
            setShowNewCollabs={setShowNewCollabs}
            setShowActiveProjects={setShowActiveProjects}
            showNewCollabs={showNewCollabs}
            handleLogout={handleLogout}
          />
        ): (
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

        {user ? (
          <>
            {/* Create Project (ONLY FOR BRAND REPS) */}
            {auth.roles.includes(3000) &&
            showActiveProjects &&
            !showNewCollabs ? (
              <>
                {showCreateProjectModal ? (
                  <CreateProjectModal
                    isOpen={showCreateProjectModal}
                    onClose={() => {
                      setShowCreateProjectModal(false);
                      navigate("/dashboard");
                    }}
                    project={projectModal}
                    role={auth.roles}
                    brand={user.firstName}
                    OVERLAY_STYLES={OVERLAY_STYLES}
                    className="header-right__create-project"
                  >
                    Create Project
                  </CreateProjectModal>
                ) : (
                  ""
                )}
              </>
            ) : (
              ""
            )}
            {/* Contains all the active project cards */}
            {showActiveProjects ? (
              <>
                {auth.roles.includes(3000) &&
                showActiveProjects &&
                !showNewCollabs ? (
                  <>
                    <div className="dashboard-header dashboard-header--justify-right">
                      <button
                        onClick={() => {
                          setShowCreateProjectModal(true);
                        }}
                        className="form__btn-dotted form__btn-dotted--medium"
                      >
                        <FontAwesomeIcon icon={faPlus} className="icon-left" />
                        Create a New Project
                      </button>{" "}
                    </div>{" "}
                  </>
                ) : (
                  ""
                )}
                <ActiveProjects
                  currentProjects={currentProjects}
                  expandProject={expandProject}
                />
              </>
            ) : (
              ""
            )}

            {/* Contains all the new projects */}
            {showNewCollabs ? (
              <NewCollabs
                currentProjects={currentProjects}
                expandProject={expandProject}
              />
            ) : (
              ""
            )}
          </>
        ) : (
          <Spinner />
        )}
      </div>

      {/* Expand Project */}
      <div style={BUTTON_WRAPPER_STYLES}>
        {showModal ? (
          <ProjectModal
            isOpen={showModal}
            onClose={() => {
              setShowModal(false);
            }}
            showModal={setShowModal}
            project={projectModal}
            role={auth.roles}
            OVERLAY_STYLES={OVERLAY_STYLES}
            user={user}
            // refreshDashboard={refreshDashboard}
          >
            Project Modal
          </ProjectModal>
        ) : (
          ""
          // <p>showModal is set to false.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
