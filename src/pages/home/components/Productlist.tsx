import React, { useEffect, useState } from "react";
import popular from "../../../assets/images/popular.png";
import { RootState, AppDispatch } from "../../../store/store";
import { useDispatch, useSelector } from "react-redux";
import { listapi } from "../../../store/thunks/productthunk";
import Button from "../../../components/Button";
import adgirl from "../../../assets/images/ad-girl.png";
import loadingimg from "../../../assets/images/loading.png";
import { useNavigate } from "react-router-dom";
import rightarrow from "../../../assets/images/right-arrow.png";

const Productlist: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [listitem, setListview] = useState(false);
  const [clicked, setClick] = useState(false);
  const {
    items: products,
    loading,
    error,
  } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(listapi());
  }, [dispatch]);

  if (loading) {
    return <p style={{margin: "150px 0"}}>Loading.....</p>;
  }

  if (error) {
    return <p style={{margin: "150px 0"}}>{error}</p>;
  }

  function handleload() {
    setClick(true);
    setTimeout(() => {
      setClick(false);
      setListview(true);
    }, 3000);
  }

  function handleclicks(id: number) {
    navigate(`/shop/${id}`);
  }

  return (
    <section className="product-list">
      <div className="container p-0">
        <div className="row list-first-row m-0">
          <div className="col-12 col-sm-6 col-lg-3 product-card">
            <div className="popular-div">
              <div className="popular-img">
                <img src={popular} alt="fire" />
              </div>
              <p className="popular-text">Popular Product</p>
              <p className="popular-price d-flex">
                More Product{" "}
                <span>
                  <img src={rightarrow} alt="rightarrow" />
                </span>
              </p>
            </div>
          </div>
          {products
            .filter((data) => data.id > 1 && data.id < 5)
            .map((product) => (
              <div
                className="col-12 col-sm-6 col-lg-3 product-card"
                key={product.id}
              >
                <div
                  className="card h-100"
                  onClick={() => handleclicks(product.id)}
                >
                  {product.id === 2 && <p className="sale">SALE</p>}
                  <img
                    src={product.image}
                    className="card-img-top img-fluid"
                    alt={product.title}
                  />
                  <div className="card-body">
                    <h6 className="m-0">{product.title}</h6>
                    {product.id !== 2 && <p>${product.price} USD</p>}
                    {product.id === 2 && (
                      <p>
                        <span>$100 USD</span>${product.price} USD
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>
        <div className="row list-second-row m-0">
          {products
            .filter((data) => data.id > 5 && data.id < 7)
            .map((product) => (
              <div
                className="col-12 col-sm-6 col-lg-3 product-two-card"
                key={product.id}
              >
                <div
                  className="card h-100"
                  onClick={() => handleclicks(product.id)}
                >
                  <img
                    src={product.image}
                    className="card-img-top img-fluid"
                    alt={product.title}
                  />
                  <div className="card-body">
                    <h6>{product.title}</h6>
                    <p>Price: ${product.price}</p>
                  </div>
                </div>
              </div>
            ))}
          <div className="col-12 col-lg-9 lifestyle-banner">
            <div className="lifestyle">
              <div className="lifestyle-content">
                <p className="new-lifestyle">new</p>
                <h6 className="lifestyle-text m-0">LIFESTYLE</h6>
                <h4 className="m-0">New Now: Striped cotton</h4>
                <Button
                  titleval={
                    <>
                      <span>$50.00 USD</span>
                      <span style={{ margin: "0 20px" }}>|</span>
                      <span>Buy now</span>
                    </>
                  }
                />
              </div>
              <div className="lifestyle-img">
                <img src={adgirl} alt="adgirl" />
              </div>
            </div>
          </div>
        </div>
        <div className="row list-third-row m-0">
          {products
            .filter((data) => data.id > 6 && data.id < 11)
            .map((product) => (
              <div
                className="col-12 col-sm-6 col-lg-3 product-card"
                key={product.id}
              >
                <div
                  className="card h-100"
                  onClick={() => handleclicks(product.id)}
                >
                  <img
                    src={product.image}
                    className="card-img-top img-fluid"
                    alt={product.title}
                  />
                  <div className="card-body">
                    <h6 className="m-0">{product.title}</h6>
                    <p>Price: ${product.price}</p>
                  </div>
                </div>
              </div>
            ))}
          {listitem &&
            products
              .filter((data) => data.id > 12)
              .map((product) => (
                <div
                  className="col-12 col-sm-6 col-lg-3 product-card"
                  key={product.id}
                >
                  <div
                    className="card h-100"
                    onClick={() => handleclicks(product.id)}
                  >
                    <img
                      src={product.image}
                      className="card-img-top img-fluid"
                      alt={product.title}
                    />
                    <div className="card-body">
                      <h6 className="m-0">{product.title}</h6>
                      <p>Price: ${product.price}</p>
                    </div>
                  </div>
                </div>
              ))}
        </div>
        {!listitem && (
          <div className="load-more">
            <button
              onClick={handleload}
              className="load-button"
              disabled={clicked}
            >
              {clicked ? (
                <button>
                  <img src={loadingimg} alt="loading" className="rotate" /> LOAD MORE
                </button>
              ) : (
                "LOAD MORE"
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Productlist;
