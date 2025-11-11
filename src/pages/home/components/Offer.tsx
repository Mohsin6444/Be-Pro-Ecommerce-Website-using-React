import React from "react";
import Button from "../../../components/Button";
import comments from "../../../assets/images/comment.png";
import like from "../../../assets/images/heart.png";
import clock from "../../../assets/images/clock.png";
import fashionweek from "../../../assets/images/fashion-week.png";
import popularleft from "../../../assets/images/popular-left.png";
import popularright from "../../../assets/images/popular-right.png";
import viewright from "../../../assets/images/view-right.png";
import Slider from "react-slick";

const Offer = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    arrows: true,
    slidesToShow: 1,
    slidesToScroll: 1,
     nextArrow: (
      <div className="custom-arrow next">
        <img src={popularright} alt="next" />
      </div>
    ),
    prevArrow: (
      <div className="custom-arrow prev">
        <img src={popularleft} alt="prev" />
      </div>
    ),
  };
  return (
    <section className="offer-container">
      <div className="container">
        <div className="row offer-row">
          <div className="col-12 col-lg-3 offer-197 p-0">
            <div className="off197">
              <div className="off197-content">
                <p>Number of Day</p>
                <h1 className="m-0">197</h1>
                <h6 className="m-0">Combo Sale Off Up To 50%</h6>
                <div className="offer-btn">
                  <Button titleval="BUYNOW" />
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-9 summer-off-div p-0">
            <div className="off-popular-div">
              <div className="popularoff-top">
                <div className="popular-text">
                  <p>Popular</p>
                </div>
                <div className="popular-arrow">
                  <div className="pop-left">
                    <img src={popularleft} alt="left" style={{display: "none"}}/>
                  </div>
                  <div className="pop-right">
                    <img src={popularright} alt="rigth" style={{display: "none"}}/>
                  </div>
                </div>
              </div>
              <div className="popular-bottom">
                <Slider {...settings}>
                  <div className="popularoff-bottom d-flex">
                    <div className="popularoff-summer">
                      <div className="summer-content">
                        <div className="summer-clock d-flex">
                          <img src={clock} alt="clock" />
                          <p>Date: April 05, 2017</p>
                        </div>

                        <p className="summer-text">
                          The best Summer style from Milan Fashion Week
                        </p>
                        <div className="summer-like d-flex">
                          <div className="comments d-flex">
                            <div className="comments-img">
                              <img src={comments} alt="commets" />
                            </div>
                            <div className="comments-count align-self-center">
                              <p>05</p>
                            </div>
                          </div>
                          <div className="msg-bar align-self-center">
                            <p>|</p>
                          </div>
                          <div className="like d-flex">
                            <div className="like-img">
                              <img src={like} alt="hearts" />
                            </div>
                            <div className="like-count align-self-center">
                              <p>150</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="popularoff-fashion d-flex">
                      <div className="fashion-week d-flex">
                        <div className="week-img">
                          <img src={fashionweek} alt="fashionweek" />
                        </div>
                        <div className="week-content">
                          <div className="clock d-flex">
                            <img src={clock} alt="clock" />
                            <p>Date: April 05, 2017</p>
                          </div>
                          <h6 className="m-0">Fashion Week London</h6>
                          <div className="summer-like d-flex">
                            <div className="comments d-flex">
                              <div className="comments-img">
                                <img src={comments} alt="commets" />
                              </div>
                              <div className="comments-count align-self-center">
                                <p>05</p>
                              </div>
                            </div>
                            <div className="msg-bar align-self-center">
                              <p>|</p>
                            </div>
                            <div className="like d-flex">
                              <div className="like-img">
                                <img src={like} alt="hearts" />
                              </div>
                              <div className="like-count align-self-center">
                                <p>150</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="popularoff-fashion">
                        <div className="fashion-week d-flex">
                          <div className="week-img">
                            <img src={fashionweek} alt="fashionweek" />
                          </div>
                          <div className="week-content">
                            <div className="clock d-flex">
                              <img src={clock} alt="clock" />
                              <p>Date: April 05, 2017</p>
                            </div>
                            <h6 className="m-0">Fashion Show 2017</h6>
                            <div className="summer-like d-flex">
                              <div className="comments d-flex">
                                <div className="comments-img">
                                  <img src={comments} alt="commets" />
                                </div>
                                <div className="comments-count align-self-center">
                                  <p>05</p>
                                </div>
                              </div>
                              <div className="msg-bar align-self-center">
                                <p>|</p>
                              </div>
                              <div className="like d-flex">
                                <div className="like-img">
                                  <img src={like} alt="hearts" />
                                </div>
                                <div className="like-count align-self-center">
                                  <p>150</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="view-all">
                        <p className="d-flex">
                          VIEW ALL
                          <span>
                            <img src={viewright} alt="rigth" />
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="popularoff-bottom d-flex">
                    <div className="popularoff-summer">
                      <div className="summer-content">
                        <div className="summer-clock d-flex">
                          <img src={clock} alt="clock" />
                          <p>Date: April 05, 2017</p>
                        </div>

                        <p className="summer-text">
                          The best Summer style from Milan Fashion Week
                        </p>
                        <div className="summer-like d-flex">
                          <div className="comments d-flex">
                            <div className="comments-img">
                              <img src={comments} alt="commets" />
                            </div>
                            <div className="comments-count align-self-center">
                              <p>05</p>
                            </div>
                          </div>
                          <div className="msg-bar align-self-center">
                            <p>|</p>
                          </div>
                          <div className="like d-flex">
                            <div className="like-img">
                              <img src={like} alt="hearts" />
                            </div>
                            <div className="like-count align-self-center">
                              <p>150</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="popularoff-fashion d-flex">
                      <div className="fashion-week d-flex">
                        <div className="week-img">
                          <img src={fashionweek} alt="fashionweek" />
                        </div>
                        <div className="week-content">
                          <div className="clock d-flex">
                            <img src={clock} alt="clock" />
                            <p>Date: April 05, 2017</p>
                          </div>
                          <h6 className="m-0">Fashion Week London</h6>
                          <div className="summer-like d-flex">
                            <div className="comments d-flex">
                              <div className="comments-img">
                                <img src={comments} alt="commets" />
                              </div>
                              <div className="comments-count align-self-center">
                                <p>05</p>
                              </div>
                            </div>
                            <div className="msg-bar align-self-center">
                              <p>|</p>
                            </div>
                            <div className="like d-flex">
                              <div className="like-img">
                                <img src={like} alt="hearts" />
                              </div>
                              <div className="like-count align-self-center">
                                <p>150</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="popularoff-fashion">
                        <div className="fashion-week d-flex">
                          <div className="week-img">
                            <img src={fashionweek} alt="fashionweek" />
                          </div>
                          <div className="week-content">
                            <div className="clock d-flex">
                              <img src={clock} alt="clock" />
                              <p>Date: April 05, 2017</p>
                            </div>
                            <h6 className="m-0">Fashion Show 2017</h6>
                            <div className="summer-like d-flex">
                              <div className="comments d-flex">
                                <div className="comments-img">
                                  <img src={comments} alt="commets" />
                                </div>
                                <div className="comments-count align-self-center">
                                  <p>05</p>
                                </div>
                              </div>
                              <div className="msg-bar align-self-center">
                                <p>|</p>
                              </div>
                              <div className="like d-flex">
                                <div className="like-img">
                                  <img src={like} alt="hearts" />
                                </div>
                                <div className="like-count align-self-center">
                                  <p>150</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="view-all">
                        <p className="d-flex">
                          VIEW ALL
                          <span>
                            <img src={viewright} alt="rigth" />
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offer;
