import React, { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  faCheck,
  faTimes,
  faInfoCircle,
  faArrowLeftLong,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "../api/axios";
import "../styles/register.scss";

const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;
const REGISTER_URL = "/api/register";

const RegisterForm = ({
  showInfluencerForm,
  showBrandForm,
  handleShowForms,
  role,
}) => {
  const navigate = useNavigate();
  const errRef = useRef();
  const [formData, setFormData] = useState({
    user: "",
    pwd: "",
    firstName: "",
    lastName: "",
    company: "",
    email: "",
  });
  const [validPwd, setValidPwd] = useState(false);
  const [validMatch, setValidMatch] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const [success, setSuccess] = useState(false);
  const [showInfluencerPageOne, setShowInfluencerPageOne] = useState(true);
  const [showBrandPageOne, setShowBrandPageOne] = useState(true);
  const [showBrandPageTwo, setShowBrandPageTwo] = useState(false);

  useEffect(() => {
    const result = PWD_REGEX.test(formData.pwd);
    setValidPwd(result);
    const match = formData.pwd === formData.matchPwd;
    setValidMatch(match);
  }, [formData.pwd, formData.matchPwd]);

  useEffect(() => {
    setErrMsg("");
  }, [formData.user, formData.pwd, formData.matchPwd]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowInfluencerPageOne(false);
    setShowBrandPageOne(false);
    console.log("inside handle submit");

    const v2 = PWD_REGEX.test(formData.pwd);
    if (!v2) {
      setErrMsg("Invalid Entry");
      return;
    }

    try {
      const payload = JSON.stringify({
        ...formData,
        role,
      });
      console.log(payload);
      const response = await axios.post(REGISTER_URL, payload, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      console.log(response);
      if (response.status === 200) {
        setSuccess(true);
        setFormData({
          user: "",
          pwd: "",
          firstName: "",
          lastName: "",
          company: "",
          email: "",
        });
      } else {
        alert(response.status);
      }
    } catch (err) {
      if (!err?.response) {
        setErrMsg("No Server Response");
      } else if (err.response?.status === 400) {
        setErrMsg("Username is taken");
      } else {
        setErrMsg("Registration Failed");
      }
      errRef.current.focus();
    }
  };

  const handleNextPage = (e) => {
    e.preventDefault();
    setShowBrandPageOne(false);
    setShowBrandPageTwo(true);
  };

  return (
    <>
      {success ? (
        <section>
          <h1 className="register__title">Account Created!</h1>
          <p>
            <button
              onClick={() => {
                navigate("/login");
              }}
              className="register__btn-cta"
            >
              Sign In
            </button>
          </p>
        </section>
      ) : (
        <>
          {showInfluencerForm && !showBrandForm ? (
            <section className="landing__container-left">
              <p
                ref={errRef}
                className={errMsg ? "errmsg" : "offscreen"}
                aria-live="assertive"
              >
                {errMsg}
              </p>
              <div className="div-align-left">
                <button
                  onClick={(e) => {
                    handleShowForms(e, "reset");
                  }}
                  className="register__btn-back"
                >
                  <FontAwesomeIcon
                    icon={faArrowLeftLong}
                    className="icon-left"
                  />
                  Not an influencer?
                </button>
              </div>
              <h1 className="heading heading--medium">Welcome to the club!</h1>
              <p className="register__description">
                Just a few more steps to get access to thousands of social media
                campaigns with the top brands.
              </p>
              <h4 className="register__subheader">Create an Account</h4>
              {showInfluencerPageOne ? (
                <>
                  <form onSubmit={handleSubmit} className="register-form">
                    <label htmlFor="firstName" className="register-form__label">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      autoComplete="off"
                      onChange={handleChange}
                      required
                      placeholder="first name"
                      className="register-form__input"
                    />
                    <label htmlFor="lastName" className="register-form__label">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      autoComplete="off"
                      onChange={handleChange}
                      required
                      placeholder="last name"
                      className="register-form__input"
                    />
                    <label htmlFor="username" className="register-form__label">
                      Username:
                    </label>
                    <input
                      type="username"
                      id="username"
                      name="user"
                      autoComplete="off"
                      onChange={handleChange}
                      required
                      placeholder="Username"
                      className="register-form__input"
                    />
                    <label htmlFor="email" className="register-form__label">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="off"
                      onChange={handleChange}
                      required
                      placeholder="email"
                      className="register-form__input"
                    />
                    <div className="register-form__label-row-container">
                      <label
                        htmlFor="password"
                        className="register-form__label"
                      >
                        Password:
                        <span className={validPwd ? "valid" : "hide"}>
                          <FontAwesomeIcon icon={faCheck} />
                        </span>
                        <span className={validPwd || !formData.pwd ? "hide" : "invalid"}>
                          <FontAwesomeIcon icon={faTimes} />
                        </span>
                      </label>
                    </div>

                    <input
                      type="password"
                      id="password"
                      name="pwd"
                      onChange={handleChange}
                      required
                      aria-invalid={validPwd ? "false" : "true"}
                      aria-describedby="pwdnote"
                      placeholder="password"
                      className="register-form__input register-form__input--password"
                    />
                    <p id="uidnote" className="register-form__instructions">
                      Use 8 or more characters with at least one upper case
                      letter, lower case letter, number, and special character.
                    </p>
                    <label
                      htmlFor="confirm_pwd"
                      className="register-form__label"
                    >
                      Confirm Password:
                      <span
                        className={validMatch && formData.matchPwd ? "valid" : "hide"}
                      >
                        <FontAwesomeIcon icon={faCheck} />
                      </span>
                      <span
                        className={validMatch || !formData.matchPwd ? "hide" : "invalid"}
                      >
                        <FontAwesomeIcon icon={faTimes} />
                      </span>
                    </label>
                    <input
                      type="password"
                      id="confirm_pwd"
                      name="matchPwd"
                      onChange={handleChange}
                      required
                      aria-invalid={validMatch ? "false" : "true"}
                      aria-describedby="confirmnote"
                      placeholder="confirm password"
                      className={
                        validMatch || !formData.matchPwd
                          ? "register-form__input"
                          : "register-form__input--invalid"
                      }
                    />

                    <div className="flex-col-center">
                      <button className="register__btn-cta">
                        Create New Account
                      </button>
                      <p className="register__text register__text--subtle">
                        Already have an account?{" "}
                        <Link
                          to="/login"
                          className="register__text register__text--subtle text--underline"
                        >
                          Log In Instead
                        </Link>
                      </p>
                    </div>
                  </form>
                </>
              ) : (
                ""
              )}
            </section>
          ) : (
            ""
          )}

          {showBrandForm && !showInfluencerForm ? (
            <section className="landing__container-left">
              <p
                ref={errRef}
                className={errMsg ? "errmsg" : "offscreen"}
                aria-live="assertive"
              >
                {errMsg}
              </p>
              <div className="div-align-left">
                <button
                  onClick={(e) => {
                    handleShowForms(e, "reset");
                  }}
                  className="register__btn-back"
                >
                  <FontAwesomeIcon
                    icon={faArrowLeftLong}
                    className="icon-left"
                  />
                  Not a brand?
                </button>
              </div>
              <h1 className="heading heading--medium">Welcome to the club!</h1>
              <p className="register__description">
                Just a few more steps to get access to thousands of
                micro-influencers, perfect for your next campaign.
              </p>
              <h4 className="register__subheader">Create an Account</h4>
              {showBrandPageOne ? (
                <>
                  <form onSubmit={handleNextPage} className="register-form">
                    <div className="label-row-container label-row-container--justify-left">
                      <div className="label-row-container__col label-row-container__col--half">
                        <label
                          htmlFor="firstName"
                          className="register-form__label"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          autoComplete="off"
                          onChange={handleChange}
                          required
                          placeholder="first name"
                          className="register-form__input"
                        />
                      </div>
                      <div className="label-row-container__col label-row-container__col--half">
                        <label
                          htmlFor="lastName"
                          className="register-form__label"
                        >
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          autoComplete="off"
                          onChange={handleChange}
                          required
                          placeholder="last name"
                          className="register-form__input"
                        />
                      </div>
                    </div>

                    <label htmlFor="username" className="register-form__label">
                      Username:
                    </label>
                    <input
                      type="email"
                      id="username"
                      name="user"
                      autoComplete="off"
                      onChange={handleChange}
                      required
                      placeholder="Username"
                      className="register-form__input"
                    />
                    <label htmlFor="email" className="register-form__label">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="off"
                      onChange={handleChange}
                      required
                      placeholder="email"
                      className="register-form__input"
                    />
                    <label htmlFor="company" className="register-form__label">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      autoComplete="off"
                      onChange={handleChange}
                      required
                      placeholder="company"
                      className="register-form__input"
                    />

                    <div className="flex-col-center">
                      <button className="register__btn-cta">
                        Next
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                ""
              )}
              {showBrandPageTwo ? (
                <>
                  <form onSubmit={handleSubmit} className="register-form">
                    <div className="register-form__label-row-container">
                      <label
                        htmlFor="password"
                        className="register-form__label"
                      >
                        Password:
                        <span className={validPwd ? "valid" : "hide"}>
                          <FontAwesomeIcon icon={faCheck} />
                        </span>
                        <span className={validPwd || !formData.pwd ? "hide" : "invalid"}>
                          <FontAwesomeIcon icon={faTimes} />
                        </span>
                      </label>
                    </div>

                    <input
                      type="password"
                      id="password"
                      name="pwd"
                      onChange={handleChange}
                      required
                      aria-invalid={validPwd ? "false" : "true"}
                      aria-describedby="pwdnote"
                      placeholder="password"
                      className="register-form__input register-form__input--password"
                    />
                    <p
                      id="uidnote"
                      className={
                        !validPwd
                          ? "register-form__instructions"
                          : "register-form__instructions--offscreen"
                      }
                    >
                      Use 8 or more characters with at least one upper case
                      letter, lower case letter, number, and special character.
                    </p>
                    <label
                      htmlFor="confirm_pwd"
                      className="register-form__label"
                    >
                      Confirm Password:
                      <span
                        className={validMatch && formData.matchPwd ? "valid" : "hide"}
                      >
                        <FontAwesomeIcon icon={faCheck} />
                      </span>
                      <span
                        className={validMatch || !formData.matchPwd ? "hide" : "invalid"}
                      >
                        <FontAwesomeIcon icon={faTimes} />
                      </span>
                    </label>
                    <input
                      type="password"
                      id="confirm_pwd"
                      name="matchPwd"
                      onChange={handleChange}
                      required
                      aria-invalid={validMatch ? "false" : "true"}
                      aria-describedby="confirmnote"
                      placeholder="confirm password"
                      className={
                        validMatch || !formData.matchPwd
                          ? "register-form__input"
                          : "register-form__input--invalid"
                      }
                    />

                    <div className="flex-col-center">
                      <button className="register__btn-cta">
                        Create New Account
                      </button>
                      <p className="register__text register__text--subtle">
                        Already have an account?{" "}
                        <Link
                          to="/login"
                          className="register__text register__text--subtle text--underline"
                        >
                          Log In Instead
                        </Link>
                      </p>
                    </div>
                  </form>
                </>
              ) : (
                ""
              )}
            </section>
          ) : (
            ""
          )}
        </>
      )}
    </>
  );
};

export default RegisterForm;
