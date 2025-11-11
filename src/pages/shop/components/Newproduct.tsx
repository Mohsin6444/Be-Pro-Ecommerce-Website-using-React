import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const Newproduct = () => {
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    arrows: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    vertical: true,      
  verticalSwiping: true
  };
  return (
    <section className="newproduct-section">
      <div className="container">
        <div className="newproduct">
          <Slider {...settings}>
            <div className="newproduct-content">
              <p>NEW PRODUCT</p>
              <h1 className="m-0">The new Collection of Summer</h1>
            </div>
            <div className="newproduct-content">
              <p>NEW PRODUCT</p>
              <h1 className="m-0">The new Collection of Summer</h1>
            </div>
            <div className="newproduct-content">
              <p>NEW PRODUCT</p>
              <h1 className="m-0">The new Collection of Summer</h1>
            </div>
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Newproduct;
