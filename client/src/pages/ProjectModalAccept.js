import React from "react";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../styles/projectmodalaccept.scss";

const ProjectModalAccept = ({ acceptProject, showSuccess, cancel, onClose }) => {
  return (
    <div className="project-modal-accept">
      {!showSuccess ? (
        <>
          <h1 className="project-modal-accept__heading">
            Are you sure you want to accept this campaign?
          </h1>
          <div className="project-modal-accept__btn-container">
            <button className="project-modal-accept__btn project-modal-accept__btn--cancel" onClick={cancel}>
              Cancel
            </button>
            <button
              type="button"
              className="project-modal-accept__btn project-modal-accept__btn--accept"
              onClick={(e) => {
                acceptProject(e);
              }}
            >
              <FontAwesomeIcon icon={faCheck} className="icon-left" />
              Accept
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="project-modal-accept__success">
            <h1 className="project-modal-accept__heading">
              Success!
            </h1>
            <p className="project-modal-accept__text">
              You can get started on this campaign. Make sure <br /> to follow
              the guidelines during content creation.
            </p>
            <button className="project-modal-accept__btn project-modal-accept__btn--ok" onClick={onClose}>
              Ok
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectModalAccept;
