import React from "react";
import firstudio from "../assets/images/fir-studio.png";
import villatex from "../assets/images/villatex.png";
import fr from "../assets/images/fr.png";
import cropit from "../assets/images/villatex.png";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Company = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div>
      <section className="company-brand-section">
        <div className="container">
          <div className="row">
            <Slider {...settings}>
              <div className="col-3">
                <div className="firstudio">
                  <img src={firstudio} alt="firstudio" className="img-fluid" />
                </div>
              </div>
              <div className="col-3">
                <div className="firstudio">
                  <img src={villatex} alt="villatex" className="img-fluid" />
                </div>
              </div>
              <div className="col-3">
                <div className="firstudio">
                  <img src={fr} alt="fr" className="img-fluid" />
                </div>
              </div>
              <div className="col-3">
                <div className="firstudio">
                  <img src={cropit} alt="cropit" className="img-fluid" />
                </div>
              </div>
              <div className="col-3">
                <div className="firstudio">
                  <img src={firstudio} alt="firstudio" className="img-fluid" />
                </div>
              </div>
            </Slider>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;
