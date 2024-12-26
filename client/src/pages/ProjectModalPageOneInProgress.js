import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";

import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import greyCircle from "../assets/greycircle.jpg";
import axios from "../api/axios";
import ToDoList from "../components/ToDoList";

const ADD_PROJECT_IMAGES_URL = "/api/addprojectimage";

const ProjectModalPageOneInProgress = ({
  id,
  reviewDeadline,
  deadline,
  tiktokTask,
  youtubeTask,
  instagramTask,
  status,
  handleSubmit,
}) => {
  const [showSubmitDraft, setShowSubmitDraft] = useState(false);

  const [showUploadSuccess, setShowUploadSuccess] = useState(false);
  const [showRequestReview, setShowRequestReview] = useState(false);

  const [socialExample, setSocialExample] = useState("");
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState("");

  const [selectedFile, setSelectedFile] = useState();
  const [isFilePicked, setIsFilePicked] = useState(false);
  const [awsImage, setAwsImage] = useState("");
  const [project, setProject] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const uploadImgFileHandler = (e) => {
    const file = e.target.files[0];
    const validImageTypes = ["image/png", "image/jpeg", "image/gif"];
    if (file && validImageTypes.includes(file.type)) {
      setSelectedFile(file);
      setIsFilePicked(true);
    } else {
      setErrMsg("Invalid file type. Please upload a PNG, JPEG, or GIF image.");
    }
  };

  const handleAwsUpload = async (e, type) => {
    e.preventDefault();
    let file;
    if (type === "image") {
      file = selectedFile;
    }

    try {
      const res = await axios.get("/api/s3");
      const { uploadURL, publicURL } = res.data;
      console.log("got the secure url from Supabase S3", uploadURL);

      await fetch(uploadURL, {
        method: "PUT",
        headers: {
          "Content-Type": file.type,
        },
        body: file,
      });

      if (type === "image") {
        console.log(publicURL);
        setAwsImage(publicURL);
        updateProjectExamples(publicURL);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const updateProjectExamples = async (imageID, social, type) => {
    try {
      const payload = JSON.stringify({
        projectID: id,
        imageURL: imageID,
        social: socialExample,
        type: "Submission",
      });
      const response = await axios.post(ADD_PROJECT_IMAGES_URL, payload, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      setUploadSuccessMsg(
        `Submission for  ${
          socialExample[0].toUpperCase() + socialExample.slice(1)
        } was succesfully uploaded! You may add more files for other submissions. `
      );

      setSocialExample("");

      if (response.status === 200) {
      } else {
        alert(response.status);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="project-modal-page-wrapper">
      <div className="to-do">
        <div className="to-do-left">
          <ToDoList
            status={status}
            tiktokTask={tiktokTask}
            youtubeTask={youtubeTask}
            instagramTask={instagramTask}
          />
        </div>
        <div className="to-do-right">
          {status !== "brand reviewing" ? (
            <div className="to-do__card">
              <div className="guidelines-card__header">
                {/* Left Icon */}
                <FontAwesomeIcon
                  icon={faCircleExclamation}
                  className="icon-highlight guidelines-card__flex-one"
                />
                {/* Middle Text */}
                <div className="guidelines-card__flex-two">
                  <p className="to-do__title">Submit Draft</p>
                </div>
                {/* Toggle Button */}
                <button
                  type="button"
                  className="guidelines-card__flex-three guidelines-card__btn-expand"
                  onClick={() => {
                    setShowSubmitDraft(!showSubmitDraft);
                  }}
                >
                  {showSubmitDraft ? (
                    <>
                      <FontAwesomeIcon icon={faAngleUp} />
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faAngleDown} />
                    </>
                  )}
                </button>
              </div>
              {showSubmitDraft ? (
                <form
                  className="form form--small"
                  encType="multipart/form-data"
                >
                  <label htmlFor="avatar" className="form__label">
                    <input
                      type="file"
                      id="avatar"
                      name="avatar"
                      onChange={uploadImgFileHandler}
                      required
                      className="create-project-form__input create-project-form__input--file"
                    />
                  </label>

                  <p id="uidnote" className="form__instructions">
                    Max 2MB, .png only
                  </p>
                  <label htmlFor="social">
                    Which deliverable is this an example for?
                  </label>
                  <select
                    name="social"
                    id="social"
                    onChange={(e) => {
                      console.log(e.target.value);
                      setSocialExample(e.target.value);
                    }}
                    value={socialExample}
                    className="form__input form__input--select "
                  >
                    <option value="none" className="form__social">
                      Select Platform
                    </option>
                    <option
                      value="instagram"
                      className="create-project-form__social"
                    >
                      Instagram
                    </option>
                    <option
                      value="tiktok"
                      className="create-project-form__social"
                    >
                      Tik Tok
                    </option>
                    <option
                      value="youtube"
                      className="create-project-form__social"
                    >
                      Youtube
                    </option>
                  </select>

                  <div className="flex-col-center">
                    {awsImage ? (
                      <img
                        className="form__profile-pic"
                        src={awsImage}
                        alt="aws avatar"
                      />
                    ) : (
                      <img
                        className="form__profile-pic"
                        src={greyCircle}
                        alt="blank avatar"
                      />
                    )}
                    {uploadSuccessMsg ? (
                      <p className="form__text form__text--success">
                        {uploadSuccessMsg}
                      </p>
                    ) : (
                      " "
                    )}
                    <button
                      type="submit"
                      onClick={(e) => {
                        handleAwsUpload(e, "image");
                        setShowRequestReview(true);
                      }}
                      className="form__btn-dotted form__btn-dotted--large mb-1p5"
                    >
                      Upload Photo
                    </button>
                    {showRequestReview ? (
                      <>
                        <p>Done uploading?</p>
                        <button
                          className="btn-cta mb-1"
                          style={{ margin: "0 auto", marginTop: "1rem" }}
                          onClick={(e) => {
                            handleSubmit("influencer submit draft", e);
                            setShowUploadSuccess(true);
                            setShowRequestReview(false);
                          }}
                        >
                          Request review
                        </button>
                      </>
                    ) : (
                      ""
                    )}
                    {showUploadSuccess ? (
                      <>
                        <p>
                          ✅ Successfully submitted draft! Please wait for the
                          brand to review. You may now close the page.
                        </p>
                      </>
                    ) : (
                      ""
                    )}
                  </div>
                </form>
              ) : (
                ""
              )}
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModalPageOneInProgress;
