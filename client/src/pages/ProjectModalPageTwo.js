import React from "react";
import "../styles/projectmodalpagetwo.scss";

const ProjectModalPageTwo = ({
  paymentMethod,
  paymentPrice,
  paymentProduct,
}) => {
  const generatePaymentMethodText = (paymentMethod) => {
    if (paymentMethod.toLowerCase() === "payment and product")
      return "Payment + Product";
    if (paymentMethod.toLowerCase() === "payment only") return "Payment";
    if (paymentMethod.toLowerCase() === "product only") return "Product";
  };

  return (
    <div className="project-modal-page-two">
      <div className="page">
        <div className="project-modal-page__group">
          <h4 className="project-modal-page__label">Compensation Type</h4>
          <p className="project-modal-page__value">
            {generatePaymentMethodText(paymentMethod)}
          </p>
        </div>

        {paymentMethod.toLowerCase() === "payment only" ||
        paymentMethod.toLowerCase() === "payment and product" ? (
          <>
            <div className="project-modal-page__group">
              <h4 className="project-modal-page__label">Payment Method</h4>
              <p className="project-modal-page__value">Stripe</p>
            </div>
            <div className="project-modal-page__group">
              <h4 className="project-modal-page__label">Payment Amount</h4>
              <p className="project-modal-page__value">${paymentPrice}</p>
            </div>
          </>
        ) : (
          ""
        )}
        {paymentMethod.toLowerCase() === "product only" ||
        paymentMethod.toLowerCase() === "payment and product" ? (
          <div className="project-modal-page__group">
            <h4 className="project-modal-page__label">Product Description</h4>
            <p className="project-modal-page__value">{paymentProduct}</p>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default ProjectModalPageTwo;
