import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home(props) {
    return (
        <div>
            <div className="home-banner">
                <h1>Welcome to Paper &amp; Pen</h1>
                <p>
                    Your favourite place for notebooks,
                    pens and school supplies.
                </p>
                <Link
                    className="shop-button"
                    to="/products"
                >
                    Shop Now
                </Link>
            </div>

            <div className="page-content">
                <h2>Featured Products</h2>

                <div className="product-list">
                    {products.slice(0, 4).map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            addToCart={props.addToCart}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Home;
