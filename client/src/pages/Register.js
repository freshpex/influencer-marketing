import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import "../styles/register.scss";
import influencerHeadshot from "../assets/register/black-model-afro.png";
import signUpImg from "../assets/signup.png";
import RegisterForm from "../components/RegisterForm";
import RegisterSelect from "../components/RegisterSelect";
import Links from "../components/Links";

const Register = () => {
  // Landing page
  const [showLanding, setShowLanding] = useState(true);
  const [showRegisterSelect, setShowRegisterSelect] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showInfluencerForm, setShowInfluencerForm] = useState(false);
  const [showBrandForm, setShowBrandForm] = useState(false);

  // Change the state based on the child elements
  const handleShowForms = (e, form) => {
    e.preventDefault();

    if (form === "influencer") {
      setShowRegisterSelect(false);
      setShowForm(true);
      setShowInfluencerForm(true);
    }
    if (form === "brand") {
      setShowRegisterSelect(false);
      setShowForm(true);
      setShowBrandForm(true);
    }
    // if user wants to go back to landing page
    if (form === "reset") {
      setShowForm(false);
      setShowRegisterSelect(true);
      setShowBrandForm(false);
      setShowInfluencerForm(false);
    }
  };

  return (
    <>
      <main className="app-outer">
        <div className="app-inner--narrow">
          <Links />

          {/* Landing Page */}
          {showLanding ? (
            <section className="landing">
              <div className="landing__container-left">
                {/* Show the Landing Page */}
                {showRegisterSelect ? (
                  <RegisterSelect handleShowForms={handleShowForms} />
                ) : (
                  ""
                )}
                {/* Show the Influencer or Brand Form */}
                {showForm ? (
                  <RegisterForm
                    showInfluencerForm={showInfluencerForm}
                    showBrandForm={showBrandForm}
                    handleShowForms={handleShowForms}
                    role={showInfluencerForm ? "influencer" : "brand"}
                  />
                ) : (
                  ""
                )}
              </div>
              <div className="landing__img-container">
                {!showInfluencerForm && !showBrandForm ? (
                  <img
                    src={influencerHeadshot}
                    alt="headshot of a model in a black coat"
                    className="landing__img-right"
                  />
                ) : (
                  <img
                    src={signUpImg}
                    alt="headshot of a model in a black coat"
                    className="landing__img-right"
                  />
                )}
              </div>
            </section>
          ) : (
            ""
          )}
        </div>
        <Outlet />
      </main>
    </>
  );
};

export default Register;
