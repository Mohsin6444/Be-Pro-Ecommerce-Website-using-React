import React from "react";
import suits from "../../../assets/images/suits.png";

const Design = () => {
  return (
    <section className="design-container">
      <div className="container p-0">
        <div className="row design-row">
          <div className="col-12 col-lg-6">
            <div className="suits-div">
              <div className="suits-content">
                <p className="suits-text">SUITS</p>
                <h4 className="m-0">Slim Fit Prince of Wales Check Wool</h4>
                <p className="suits-price">• 2,295.00 USD</p>
              </div>
              <div className="suits-img">
                <img src={suits} alt="suits" />
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className="suits-div">
              <div className="suits-content">
                <p className="suits-text">SCARVES</p>
                <h4 className="m-0">Lightweight check wool cashmere scarf</h4>
                <p className="suits-price">• 425.00 USD</p>
              </div>
              <div className="suits-img">
                <img src={suits} alt="scarves" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Design;
