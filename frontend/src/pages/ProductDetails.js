import React from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails(props) {
    const params = useParams();
    const productId = Number(params.id);
    let selectedProduct = null;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id === productId) {
            selectedProduct = products[i];
        }
    }

    if (selectedProduct === null) {
        return (
            <div className="page-content">
                <h1>Product Not Found</h1>
                <Link
                    className="shop-button"
                    to="/products"
                >
                    Back to Products
                </Link>
            </div>
        );
    }

    function addProduct() {
        props.addToCart(selectedProduct);
    }

    return (
        <div className="page-content">
            <div className="product-details">
                <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                />

                <div className="product-details-info">
                    <p className="product-category">
                        {selectedProduct.category}
                    </p>
                    <h1>{selectedProduct.name}</h1>
                    <p className="product-price">
                        ₹{selectedProduct.price}
                    </p>
                    <p>{selectedProduct.description}</p>
                    <button
                        className="add-button"
                        onClick={addProduct}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;
