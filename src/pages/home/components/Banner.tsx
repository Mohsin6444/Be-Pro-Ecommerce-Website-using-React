import React from "react";
import bannergirl from "../../../assets/images/banner-girl.png";
import Button from "../../../components/Button";
import leftArrow from "../../../assets/images/left-arrow.png";
import rightArrow from "../../../assets/images/right-arrow.png";
import shipping from "../../../assets/images/shipping.png";
import returnproduct from "../../../assets/images/return.png";
import payment from "../../../assets/images/payment.png";
import support from "../../../assets/images/support.png";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate();
  function handleshop(){
    navigate("/shop")
  }
  return (
    <section className="banner-container">
      <div
        id="carouselExampleControls"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="row">
              <div className="col-12 p-0">
                <div className="banner-section">
                  <div className="banner-img">
                    <img src={bannergirl} alt="banner-girl" />
                  </div>
                  <div className="banner-content">
                    <h1 className="m-0">FASHION</h1>
                    <h2 className="m-0">New Arrival</h2>
                    <Button titleval="BUY NOW" onClick={handleshop}/>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="carousel-item">
            <div className="row">
              <div className="col-12 p-0">
                <div className="banner-section">
                  <div className="banner-img">
                    <img src={bannergirl} alt="banner-girl" />
                  </div>
                  <div className="banner-content">
                    <h1 className="m-0">DESIGN</h1>
                    <h2 className="m-0">New Arrival</h2>
                    <Button titleval="BUY NOW" onClick={handleshop}/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="prev"
        >
          <img src={leftArrow} alt="Previous" className="custom-arrow" />
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="next"
        >
          <img src={rightArrow} alt="Next" className="custom-arrow" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      <div className="feature-container">
        <div className="container">
          <div className="feature-section">
            <div className="row m-0 p-0">
              <div className="col-12 col-md-6 col-lg-3 p-0">
                <div className="feature">
                  <div className="shipping-img align-self-center">
                    <img src={shipping} alt="shipping" className="img-fluid" />
                  </div>
                  <div className="shipping-content">
                    <h6 className="feature-text">Free Shipping</h6>
                    <p className="feature-price">Order over $99</p>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-lg-3 p-0">
                <div className="feature">
                  <div className="return-img align-self-center">
                    <img
                      src={returnproduct}
                      alt="return"
                      className="img-fluid"
                    />
                  </div>
                  <div className="return-content">
                    <h6 className="feature-text">30 days return</h6>
                    <p className="feature-price">If goods have problem</p>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-lg-3 p-0">
                <div className="feature">
                  <div className="payment-img align-self-center">
                    <img src={payment} alt="payment" className="img-fluid" />
                  </div>
                  <div className="payment-content">
                    <h6 className="feature-text">Secure payment</h6>
                    <p className="feature-price">100% secure payment</p>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-lg-3 p-0">
                <div className="feature" style={{ border: "none" }}>
                  <div className="support-img align-self-center">
                    <img src={support} alt="support" className="img-fluid" />
                  </div>
                  <div className="support-content">
                    <h6 className="feature-text">24h Support</h6>
                    <p className="feature-price">Dedicated Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
