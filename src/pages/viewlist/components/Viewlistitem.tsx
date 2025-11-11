import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { AppDispatch, RootState } from "../../../store/store";
import { viewapi, listapi } from "../../../store/thunks/productthunk";
import viewreview from "../../../assets/images/star4-review.png";
import { addTocart } from "../../../store/slice/cartSlice";
import plus from "../../../assets/images/add-to-cart-plus.png";
import minous from "../../../assets/images/add-card-minous.png";
import { useNavigate } from "react-router-dom";
import popular from "../../../assets/images/popular.png";
import rightarrow from "../../../assets/images/right-arrow.png";
import heart from "../../../assets/images/heart.png";

export default function Viewlistitem() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [count, setCount] = useState(1);
  const {
    selectedproduct,
    loading,
    error,
    items: products,
  } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(viewapi(Number(id)));
  }, [id]);
  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(listapi());
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (error) return <p style={{ textAlign: "center" }}>{error}</p>;
  if (!selectedproduct) return null;

  function increment() {
    setCount((prev) => prev + 1);
  }
  function decrement() {
    if (count > 1) {
      setCount((prev) => prev - 1);
    }
  }
  function handleclicks(qty: number) {
    if (!selectedproduct) return;
    dispatch(
      addTocart({
        id: selectedproduct.id,
        title: selectedproduct.title,
        price: selectedproduct.price,
        image: selectedproduct.image,
        quantity: qty,
      })
    );
  }

  function handleelement(id: number) {
    navigate(`/shop/${id}`);
  }

  return (
    <>
      <section className="view-list-section">
        <div className="container p-0">
          <div className="view-list row m-0">
            <div className="col-12 col-lg-6 ">
              <div className="view-list-content text-start">
                <p>LIFESTYLE</p>
                <h1 className="m-0">{selectedproduct.title}</h1>
                <div className="view-review d-flex">
                  <img src={viewreview} alt="star-review" />
                  <p>
                    4 reviews <span>|</span> Write your review
                  </p>
                </div>
                <div className="dress-variant d-flex">
                  <div className="color">
                    <p>COLOR :</p>
                    <div className="color-shape d-flex">
                      <div className="white"></div>
                      <div className="red"></div>
                      <div className="yellow"></div>
                      <div className="green"></div>
                    </div>
                  </div>
                  <div className="size">
                    <p>SIZE :</p>
                    <div className="size-len d-flex">
                      <div className="size-measure">S</div>
                      <div className="size-measure">M</div>
                      <div className="size-measure">L</div>
                      <div className="size-measure">XL</div>
                    </div>
                  </div>
                </div>
                <div className="product-details d-flex">
                  <div className="price">
                    <h2 className="m-0">
                      $ {selectedproduct.price} <span>$ 100</span>
                    </h2>
                  </div>
                  <div className="add-to-cart d-flex">
                    <div className="count-cart">
                      <button onClick={decrement}>
                        <img src={minous} alt="minous" />
                      </button>
                      <span>{count}</span>
                      <button onClick={increment}>
                        <img src={plus} alt="plus" />
                      </button>
                    </div>
                    <div className="add-to-cart-btn">
                      <button onClick={() => handleclicks(count)}>
                        <span>+</span>ADD TO CART
                      </button>
                    </div>
                  </div>
                </div>
                <div className="add-whishlist">
                  <p>
                    <span>
                      <img src={heart} alt="heart" />
                    </span>{" "}
                    Add to Wish List
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-6 align-self-center">
              <div className="product">
                <div className="viewlist-product d-flex">
                  <div className="viewlistproduct-img">
                    <img
                      src={selectedproduct.image}
                      alt="dressimage"
                      className="img-fluid"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="display-section">
        <div className="container p-0">
          <div className="row">
            <div className="col-12 col-sm-6 col-lg-3">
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
                <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
                  <div
                    className="card h-100"
                    onClick={() => handleelement(product.id)}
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
        </div>
      </section>
    </>
  );
}
