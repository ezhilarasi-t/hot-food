import React, { useContext } from "react";

import DataContext from "../Context/DataContext";

import classes from "./ProductData.module.css";

const ProductData = () => {
  const { fooddata, AddtocartHandler } = useContext(DataContext);

  return (
    <div className="bg-dark">
      <div className="text-center text-danger pt-3">
        <h1 className={classes.namefont}>Product Items</h1>
      </div>

      {fooddata.map((data) => {
        return (
          <div className="d-inline-flex mx-3 my-3 p-2 imghover" key={data.id}>
            <div>
              <div className="rounded">
                <img
                  src={data.image}
                  alt="datapicture"
                  width="200rem"
                  height="200rem"
                  className="mx-auto d-block rounded"
                />
              </div>

              <div
                className="text-white pt-1 "
                style={{
                  fontFamily: "cursive",
                  wordBreak:"break-word",
                }}
              >
                <h5 style={{}}> {data.itemname}</h5>
              </div>

              <div className="text-white pt-1">
                <h6
                  style={{
                    fontFamily: "cursive",
                  }}
                >
                  <b>$</b>

                  {data?.price}
                </h6>
              </div>

              <div>
                <div className="text-white pt-1">
                  <button className={classes.addtocartbutton} type="button">
                    <b
                      style={{
                        fontFamily: "cursive",
                      }}
                      onClick={() => AddtocartHandler(data)}
                    >
                      Add to Cart
                    </b>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductData;
