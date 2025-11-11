import React from 'react'
import skirt from "../../../assets/images/banner-dress.png";

const Lifestylead = () => {
  return (
    <section className="collection-ad-section">
        <div className="container p-0">
          <div className="collection-ad d-flex">
            <div className="collection-ad-left d-flex">
              <div className="collection-ad-content">
                <p>LIFESTYLE</p>
                <h3 className="m-0">New Now: Striped cotton</h3>
                <button>More info</button>
              </div>
              <div className="skirt-dress">
                <img src={skirt} alt="skirt" />
              </div>
            </div>
            <div className="fashion-content">
              <p>LIFESTYLE</p>
              <h3 className="m-0">Fashion Collection</h3>
              <button>More info</button>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Lifestylead
