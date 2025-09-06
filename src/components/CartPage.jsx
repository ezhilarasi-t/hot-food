import React, { useContext } from "react";

import DataContext from "../Context/DataContext";

import { Link } from "react-router-dom";

import { FaArrowCircleLeft } from "react-icons/fa";

const CartPage = () => {
  const { cartitems, AddItem, RemoveItem } = useContext(DataContext);

  return (
    <>
      <nav className="navbar navbar-expand-lg col-md p-3 bg-warning ">
        <Link to="/" className="nav-link">
          <b className="text-dark">
            <span className="ms-1">
              <FaArrowCircleLeft size={32} />
            </span>
          </b>
        </Link>
      </nav>

      <div className="d-flex">
        <div>
          {cartitems.length === 0 && (
            <div>
              <h4>Cart Items Are Empty. No cart items</h4>
            </div>
          )}
        </div>

        <div
          style={{ marginLeft: " auto", marginRight: "auto" }}
          className="col-sm-auto"
        >
          <h1 className="p-3 text-danger">Cart Items</h1>

          <table className="border">
            <tr className="p-3 ps-4">
              <td className="px-4 py-3">
                <b>Product Image</b>
              </td>

              <td className="px-4 py-3">
                <b>Item Name</b>
              </td>

              <td className="ps-4">
                <b>Quantity</b>
              </td>

              <td className="ps-5 pe-4">
                <b>Price</b>
              </td>
            </tr>

            {cartitems.map((item) => (
              <tr>
                <td>
                  <img
                    src={item.image}
                    alt={item.itemname}
                    width="150rem"
                    height="150rem"
                    className="p-3"
                  />
                </td>

                <td>
                  <h5>{item.itemname}</h5>
                </td>

                <td>
                  <td className="ps-3 text-success">
                    <h5>{item.quantity}</h5>
                  </td>

                  <div className="ps-4">
                    <button
                      className="btn btn-secondary me-2"
                      onClick={() => AddItem(item)}
                    >
                      +
                    </button>

                    <button
                      className="btn btn-primary "
                      onClick={() => RemoveItem(item)}
                    >
                      -
                    </button>
                  </div>
                </td>

                <td>
                  <h5 className="px-4">{item.price}</h5>
                </td>
              </tr>
            ))}
          </table>
        </div>
      </div>
    </>
  );
};

export default CartPage;
