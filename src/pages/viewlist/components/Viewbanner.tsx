import React from "react";
import { useLocation, Link } from "react-router-dom";
import viewright from "../../../assets/images/view-right.png";
import { useSelector } from "react-redux";
import { RootState } from "../../../store/store";

const Viewbanner = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter((seg) => seg);
  const { selectedproduct } = useSelector((state: RootState) => state.products);
  return (
    <section className="banner-section">
      <div className="banner">
        <h2 className="m-0">MEN'S LIFESTYLE CLOTHING</h2>
        <p>
          <Link to="/">Home</Link>
          {pathSegments.map((segment, index) => {
            const path = `/${pathSegments.slice(0, index + 1).join("/")}`;
            const isId = /^\d+$/.test(segment);
            const label =
              isId && selectedproduct?.category
                ? selectedproduct.category
                :  segment.charAt(0).toUpperCase() + segment.slice(1);

            return (
              <span key={path}>
                <img src={viewright} alt="arrow" />
                <Link
                  to={path}
                  className={
                    index == pathSegments.length -1 ? "breadcrumb-current" : ""
                  }
                >
                  {label}
                </Link>
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
};

export default Viewbanner;
