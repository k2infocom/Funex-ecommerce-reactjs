import React, { useContext } from "react";
import { WishlistContext } from "../Pages/WishlistContextProvider";
import { CartContext } from "../Pages/CartContextProvider";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  return (
    <>
      <div className="Page-section text-center py-5 position-relative overflow-hidden">
        <p className="breadcrumb-text text-muted mb-2">
          <Link to="/" className="breadcrumb-link">Home</Link> / <span className="text-dark">Wishlist</span>
        </p>
        <h2 className="page-heading fw-bold text-uppercase"> Wishlist</h2>
      </div>
 
      <div className="container">
        
        {wishlistItems.length === 0 ? (
          <div className="alert alert-danger text-center mt-5">No items in Wishlist</div>
        ) : (
          <div className="table-responsive mt-2">
                <h2 className="fw-bold ">My Wishlist</h2>
              <table className="table align-middle text-center">
              <thead className="bg-light">
                <tr>
                  <th className="product-name wl-text fw-normal">Product</th>
                  <th className="product-name wl-text fw-normal">Price</th>
                  <th className="product-name wl-text fw-normal hide-element">Stock Status</th>
                  <th className="product-name wl-text fw-normal">Action</th>
                  <th className="product-name wl-text fw-normal">Remove</th>
                </tr>
              </thead>
              <tbody>
                {wishlistItems.map((product) => (
                  <tr key={product.id}>
                    <td className="d-flex align-items-center gap-3 text-start">
                      <img
                        src={product.image}
                        alt={product.name}
                        width="80"
                        height="80"
                        className="border rounded"
                      />
                      <div>
                        <p className="product-name wl-name m-0">{product.name}</p>
                        <p className="mb-0 text-muted wl-name" style={{ fontSize: "14px" }}>
                          {product.description || "Short description here"}
                        </p>
                      </div>
                    </td>
                    <td className="product-name fs-6 product-price">₹ {product.price}</td>
                    <td className="text-success hide-element">In Stock</td>
                    <td>
                      <button
                        className="btn btn-success wl-btn"
                        onClick={() => {
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            quantity: 1,
                            image: product.image,
                          });
                          toast.success(`${product.name} added to cart`);
                        }}
                      >
                        <span className="">
                        <i className="ri-shopping-cart-line me-2"></i> <span className="hide-element"> Add to cart</span>
                        </span>
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn btn-outline-danger wl-btn"
                        onClick={() => {
                          removeFromWishlist(product.id);
                          toast.info(`${product.name} removed from wishlist`);
                        }}
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
           

        )}
      </div>
    </>
  );
};

export default Wishlist;
