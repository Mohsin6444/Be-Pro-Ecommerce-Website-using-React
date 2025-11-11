import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { RootState } from "../../../store/store";
import React, { useState } from "react";
import { decrementitem, incrementitem } from "../../../store/slice/cartSlice";


const Cartpage = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [cartval, setCardval] = useState<{ [key: number]: number }>(() =>
  cartItems.reduce((acc, items) => {
    acc[items.id] = items.quantity ?? 1;
    return acc;
  }, {} as { [key: number]: number })
);


  const increment = (id: number) => {
  setCardval((prev) => ({
    ...prev,
    [id]: prev[id] + 1,
  }));
  dispatch(incrementitem(id))
};

const decrement = (id: number) => {
  if (cartval[id] > 1) {
    setCardval((prev) => ({
      ...prev,
      [id]: prev[id] - 1,
    }));
    dispatch(decrementitem(id));
  }
  else {
    const confirmed = window.confirm("Quantity is 0. Do you want to remove this item from cart?");
    if (confirmed) {
      setCardval((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
      dispatch({ type: "cart/removeItem", payload: id });
    }
  }
};


  const total = cartItems.reduce(
    (acc, items) => acc + items.price * cartval[items.id],
    0
  );
  const taxrate = 0.2;
  const tax = taxrate * total;
  const grandtotal = tax + total;
  return (
    <section>
      <div className="container my-4">
        <div className="cart-product-list">
          <h2 className="cart-text">Cart</h2>
          {cartItems.length === 0 ? (
            <p>No items in the cart.</p>
          ) : (
            <>
              <ul className="list-group">
                {cartItems.map((item) => (
                  <li
                    key={item.id}
                    className="list-group-item d-flex order-list"
                  >
                    <div className="cart-product d-flex">
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: "160px" }}
                      />
                      <div className="cart-content">
                        <h2 className="item-text-title align-self-center my-3">
                          {item.title}
                        </h2>
                        <div className="cart-btn">
                          <div className="view-btn">
                            <div className="addtocart">
                              <button
                                className="decrement px-3 m-0"
                                onClick={() => decrement(item.id)}
                              >
                                -
                              </button>
                              <span className="mx-4 item-text">{cartval[item.id]}</span>
                              <button
                                className="increment px-3 m-0"
                                onClick={() => increment(item.id)}
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <span className="align-self-center item-text">
                      Price: ${(item.price * cartval[item.id]).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="total d-flex">
                <div className="total-content">
                  <h5 className="text-center">Grand Total</h5>
                  <p>Total Cost : ${total.toFixed(2)}</p>
                  <p>Tax Rate (2%) : ${tax.toFixed(2)}</p>
                  <p>Grand Total: ${grandtotal.toFixed(2)}</p>
                  <button onClick={() => navigate("/shop/cart/payment")}>
                    Process to payement
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Cartpage;
