import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const Event = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1, 
    slidesToScroll: 1,
  };

  return (
    <section className='event-container'>
      <div className="container">
        <Slider {...settings}>
          <div className="row">
            <div className="col-12">
              <div className="event-content text-center">
                <p>EVENT</p>
                <h3>London Fashion Week September 2017</h3>
                <p>15th - 19th September 2017</p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <div className="event-content text-center">
                <p>EVENT</p>
                <h3>New York Fashion Week October 2017</h3>
                <p>10th - 15th October 2017</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="event-content text-center">
                <p>EVENT</p>
                <h3>London Fashion Week October 2017</h3>
                <p>16th - 25th October 2017</p>
              </div>
            </div>
          </div>
        </Slider>
      </div>
    </section>
  );
};

export default Event;
