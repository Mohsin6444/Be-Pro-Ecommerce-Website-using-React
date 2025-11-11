import React from "react";
import modalx from "../assets/images/modax.png";
import facebook from "../assets/images/facebook-logo.png";
import twitter from "../assets/images/twitter-logo.png";
import be from "../assets/images/be.png";
import ball from "../assets/images/ball.png";
import linkedin from "../assets/images/linkedin.png";
import master from "../assets/images/mastercard.png";
import mastergold from "../assets/images/master-gold.png";
import paypal from "../assets/images/paypal.png";
import amc from "../assets/images/amc.png";
import visa from "../assets/images/visa.png";
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-3">
            <div className="footer-logo-div">
              <div className="footer-logo">
                <a href="#">
                  <img src={modalx} alt="logo" />
                </a>
              </div>
              <div className="foot-social">
                <div className="social-icon">
                  <a href="">
                    <img src={facebook} alt="facebook" />
                  </a>
                </div>
                <div className="social-icon">
                  <a href="">
                    <img src={twitter} alt="twitter" />
                  </a>
                </div>
                <div className="social-icon">
                  <a href="">
                    <img src={be} alt="be" />
                  </a>
                </div>
                <div className="social-icon">
                  <a href="">
                    <img src={ball} alt="ball" />
                  </a>
                </div>
                <div className="social-icon">
                  <a href="">
                    <img src={linkedin} alt="linkedin" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-6 footer-div-mid">
            <div className="foot-mid-upper">
              <Link to={""}>MAN</Link>
              <Link to={""}>WOMAN</Link>
              <Link to={""}>LOOKBOOK</Link>
              <Link to={""}>SALE</Link>
              <Link to={""}>BLOG</Link>
            </div>
            <div className="foot-sub">
              <p>SUBSCRIBE TO NEWS</p>
              <div className="form-foot">
                <form action="" >
                <input type="text" placeholder="Email Address"/>
                <div className="form-btn">
                  <button type="submit" className="m-0">SUBMIT</button>
                </div>
              </form>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-3">
            <div className="foot-contact">
              <div className="foot-contact-content">
                <p>CONTACT US</p>
                <p className="address">
                  San Francisco, California 400 Castro St, San Francisco, CA
                  (+1) 686-868-9999
                </p>
              </div>
              <div className="card-access">
                <div className="master">
                  <a href="">
                    <img src={visa} alt="card" />
                  </a>
                </div>
                <div className="master">
                  <a href="">
                    <img src={paypal} alt="card" />
                  </a>
                </div>
                <div className="master">
                  <a href="">
                    <img src={master} alt="card" />
                  </a>
                </div>
                <div className="master">
                  <a href="">
                    <img src={mastergold} alt="card" />
                  </a>
                </div>
                <div className="master">
                  <a href="">
                    <img src={amc} alt="card" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
