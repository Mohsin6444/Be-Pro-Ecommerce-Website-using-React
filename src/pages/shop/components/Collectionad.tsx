import React, { useEffect, useState, useRef } from "react";
import reload from "../../../assets/images/loading.png";
import { listapi } from "../../../store/thunks/productthunk";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../store/store";
import { useNavigate, useParams } from "react-router-dom";
import menu from "../../../assets/images/menu.png";
import { getTrackBackground, Range } from "react-range";
import loading from "../../../assets/images/loading.png";
import close from "../../../assets/images/close.png";
import pageleft from "../../../assets/images/page-left.png";
import pageright from "../../../assets/images/page-right.png";

export default function Collectionad({ min = 0, max = 1000 }) {
  const { items: products } = useSelector((state: RootState) => state.products);
  const dispatch = useDispatch<AppDispatch>();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<string>("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [priceOpen, setPriceopen] = useState(false);
  const [colorOpen, setColoropen] = useState(false);
  const [sizeOpen, setSizeopen] = useState(false);
  const [listitem, setListview] = useState(false);
  const navigate = useNavigate();
  const [localval, setLocalval] = useState([min, max]);
  const [showCount, setShowCount] = useState(2);
  const [sortOpen, setSortOpen] = useState(false);
  const [showOpen, setShowOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(showCount);
  const [currentPage, setCurrentPage] = useState(1);
  const productListRef = useRef<HTMLDivElement>(null);
  const [clicked, setClick] = useState(false);
  const [isReload, setReload] = useState(false);

  useEffect(() => {
    dispatch(listapi());
  }, [dispatch]);

  const categoryCount: { [key: string]: number } = {};
  products.forEach((product) => {
    const category = product.category;
    categoryCount[category] = (categoryCount[category] || 0) + 1;
  });

  const filteredProducts = products.filter((product) => {
    const inCategory =
      !selectedCategory || product.category === selectedCategory;

    const inPriceRange =
      product.price >= localval[0] && product.price <= localval[1];

    return inCategory && inPriceRange;
  });

  const sortedProducts =
    sortOrder === "reset"
      ? filteredProducts
      : [...filteredProducts].sort((a, b) => {
          if (sortOrder === "lowtohigh") return a.price - b.price;
          if (sortOrder === "hightolow") return b.price - a.price;
          return 0;
        });

  const handleProductClick = (id: number) => {
    navigate(`/shop/${id}`);
  };
  function handleload() {
    setClick(true);
    setTimeout(() => {
      setClick(false);
      setVisibleCount((prev) => prev + showCount);
      setCurrentPage((prev) => prev + 1);
    }, 3000);
  }
  useEffect(() => {
    setVisibleCount(showCount);
    setCurrentPage(1);
  }, [showCount]);

  const totalPages = Math.ceil(sortedProducts.length / showCount);

  function handlelist(page: number) {
    setCurrentPage(page);
    const targetVisible = page * showCount;

    setVisibleCount((prev) => (targetVisible > prev ? targetVisible : prev));

    const scrollToIndex = (page - 1) * showCount;
    const productElement = document.getElementById(`product-${scrollToIndex}`);
    if (productElement) {
      window.scrollTo({
        top: productElement.offsetTop,
        behavior: "smooth",
      });
    }
  }
  const handleResetFilters = () => {
    setReload(true);

    setTimeout(() => {
      setReload(false);
      setSelectedCategory("");
      setLocalval([min, max]);
      setSortOrder("");
      setShowCount(2);
      setCurrentPage(1);
      setVisibleCount(2);
      setDropdownOpen(false);
      setPriceopen(false);
      setColoropen(false);
      setSizeopen(false);
    }, 1000);
  };

  return (
    <>
      <section className="sorted-list-section">
        <div className="container">
          <div className="sorted-list row">
            <div className="filter-option col-12 col-lg-3 p-0">
              <div className="filter d-flex">
                <p className="align-self-center">FILTER</p>
                <div className="filter-load" onClick={handleResetFilters}>
                  <img
                    src={reload}
                    alt="reload"
                    className={isReload ? "spin" : ""}
                  />
                </div>
              </div>

              <div
                className="category"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <div className="select-content d-flex">
                  <p className={`select-text ${dropdownOpen ? "open" : ""}`}>
                    CATEGORIES
                  </p>
                  {dropdownOpen && (
                    <div
                      className="close"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <img src={close} alt="close" />
                    </div>
                  )}
                </div>

                {dropdownOpen && (
                  <div className="category-listdrop">
                    <ul className="m-0">
                      <li
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCategory("");
                        }}
                        className={selectedCategory === "" ? "active" : ""}
                      >
                        <a>
                          <p>All Category</p>
                        </a>
                      </li>
                    </ul>
                    <ul className="m-0">
                      {Object.entries(categoryCount).map(
                        ([category, count]) => (
                          <li
                            key={category}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCategory(category);
                            }}
                            className={
                              selectedCategory === category ? "active" : ""
                            }
                          >
                            <a className="d-flex">
                              <p>{category}</p> <p>{count}</p>
                            </a>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </div>

              <div
                className="pricerange"
                onClick={() => setPriceopen(!priceOpen)}
              >
                <div className="select-content d-flex">
                  <p className={`select-text ${priceOpen ? "open" : ""}`}>
                    PRICE RANGE
                  </p>
                  {priceOpen && (
                    <div className="close" onClick={() => setPriceopen(false)}>
                      <img src={close} alt="close" />
                    </div>
                  )}
                </div>
                {priceOpen && (
                  <div
                    className="price-value"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="d-flex justify-content-between price-textvalue">
                      <span>${localval[0]}</span>
                      <span>${localval[1]}</span>
                    </div>
                    <Range
                      label="Select your value"
                      step={1}
                      min={min}
                      max={max}
                      values={localval}
                      onChange={(values) => setLocalval(values)}
                      renderTrack={({ props, children }) => (
                        <div
                          {...props}
                          style={{
                            ...props.style,
                            height: "6px",
                            width: "100%",
                            background: getTrackBackground({
                              values: localval,
                              colors: ["#ccc", "#3853d8", "#ccc"],
                              min,
                              max,
                            }),
                            borderRadius: "10px",
                          }}
                        >
                          {children}
                        </div>
                      )}
                      renderThumb={({ props }) => (
                        <div
                          {...props}
                          key={props.key}
                          style={{
                            ...props.style,
                            height: "20px",
                            width: "20px",
                            backgroundColor: "#3853d8",
                            borderRadius: "50%",
                          }}
                        />
                      )}
                    />
                    <div className="d-flex justify-content-between price-setvalue">
                      <span>${localval[0]}</span>
                      <span>${localval[1]}</span>
                    </div>
                  </div>
                )}
              </div>

              <div
                className="color-select"
                onClick={() => setColoropen(!colorOpen)}
              >
                <div className="select-content d-flex">
                  <p className={`select-text ${colorOpen ? "open" : ""}`}>
                    COLOR
                  </p>
                  {colorOpen && (
                    <div className="close" onClick={() => setColoropen(false)}>
                      <img src={close} alt="close" />
                    </div>
                  )}
                </div>
                {colorOpen && (
                  <div
                    className="color-quantity d-flex"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="colosetone d-flex">
                      <div className="color white"></div>
                      <div className="color red"></div>
                      <div className="color yellow"></div>
                      <div className="color green"></div>
                    </div>
                    <div className="colosettwo d-flex">
                      <div className="color blue"></div>
                      <div className="color purple"></div>
                      <div className="color lightgreen"></div>
                      <div className="color orange"></div>
                    </div>
                  </div>
                )}
              </div>

              <div
                className="size-select"
                onClick={() => setSizeopen(!sizeOpen)}
              >
                <div className="select-content d-flex">
                  <p className={`select-text ${sizeOpen ? "open" : ""}`}>
                    SIZE
                  </p>
                  {sizeOpen && (
                    <div className="close" onClick={() => setSizeopen(false)}>
                      <img src={close} alt="close" />
                    </div>
                  )}
                </div>
                {sizeOpen && (
                  <div
                    className="size-quantity d-flex"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="size small">S</div>
                    <div className="size medium">M</div>
                    <div className="size large">L</div>
                    <div className="size extra-large">XL</div>
                  </div>
                )}
              </div>
            </div>

            <div className="listed-elements col-12 col-lg-9 p-0">
              <div className="listed-categories-works d-flex">
                <div className={`price-sort ${sortOpen ? "open" : ""}`}>
                  <select
                    className="drop-element"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    onClick={() => setSortOpen(!sortOpen)}
                  >
                    <option value="" disabled>
                      SORT BY: Price $ - $$
                    </option>
                    <option value="reset">All items</option>
                    <option value="lowtohigh">Price: Low to High</option>
                    <option value="hightolow">Price: High to Low</option>
                  </select>
                </div>
                <div className={`price-sort ${showOpen ? "open" : ""}`}>
                  <select
                    className="show-drop-element"
                    value={showCount}
                    onChange={(e) => setShowCount(Number(e.target.value))}
                    onClick={() => setShowOpen(!showOpen)}
                  >
                    <option value={2}>Show: 2</option>
                    <option value={3}>Show: 3</option>
                    <option value={6}>Show: 6</option>
                    <option value={9}>Show: 9</option>
                    <option value={12}>Show: 12</option>
                    <option value={15}>Show: 15</option>
                    <option value={20}>Show: 20</option>
                  </select>
                </div>
                <div className="menu-img">
                  <img src={menu} alt="menu" />
                </div>
                <div className="menu-img">
                  <img src={menu} alt="menu" />
                </div>
                <div className="view-menu-btn">
                  <button className="m-0">View</button>
                </div>
              </div>

              <div ref={productListRef} className="listed-options row">
                {(listitem
                  ? sortedProducts
                  : sortedProducts.slice(0, visibleCount)
                ).map((product, index) => (
                  <div
                    className="col-12 col-sm-6 col-lg-4 product-card"
                    key={product.id}
                    id={`product-${index}`}
                  >
                    <div
                      className="card h-100"
                      onClick={() => handleProductClick(product.id)}
                    >
                      {product.id === 2 && <p className="sale">SALE</p>}
                      <img
                        src={product.image}
                        className="card-img-top img-fluid"
                        alt={product.title}
                      />
                      <div className="card-body">
                        <h6 className="m-0">{product.title}</h6>
                        {product.id !== 2 ? (
                          <p>${product.price} USD</p>
                        ) : (
                          <p>
                            <span>$100 USD</span>${product.price} USD
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {visibleCount < sortedProducts.length && (
                <div className="load-more">
                  <button
                    onClick={handleload}
                    className="load-button"
                    disabled={clicked}
                  >
                    {clicked ? (
                      <button>
                        <img src={loading} alt="loading" className="rotate" />{" "}
                        LOAD MORE
                      </button>
                    ) : (
                      "LOAD MORE"
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="row pagination-row">
            <div className="pagination p-0">
              <div className="left-page align-self-center">
                <img src={pageleft} alt="arrow" />
              </div>
              <div className="page-number">
                {Array.from({ length: totalPages }, (_, index) => {
                  const page = index + 1;
                  return (
                    <button
                      key={page}
                      className={currentPage === page ? "active" : ""}
                      onClick={() => handlelist(page)}
                    >
                      {page.toString().padStart(2, "0")}
                    </button>
                  );
                })}
              </div>
              <div className="right-page align-self-center">
                <img src={pageright} alt="arrow" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
