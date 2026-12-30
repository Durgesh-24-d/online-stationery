import React from "react";
import { Link } from "react-router-dom";

function ProductCard(props) {
    function addProduct() {
        props.addToCart(props.product);
    }

    return (
        <div className="product-card">
            <Link to={"/products/" + props.product.id}>
                <img
                    src={props.product.image}
                    alt={props.product.name}
                />
                <h3>{props.product.name}</h3>
            </Link>

            <p className="product-category">
                {props.product.category}
            </p>
            <p className="product-price">
                ₹{props.product.price}
            </p>
            <button
                className="add-button"
                onClick={addProduct}
            >
                Add to Cart
            </button>
        </div>
    );
}

export default ProductCard;
