import React from "react";
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Products(props) {
    const [searchText, setSearchText] = useState("");
    const [category, setCategory] = useState("All");

    let result = [];

    for (let i = 0; i < products.length; i++) {
        const productName = products[i].name.toLowerCase();
        const searchWord = searchText.toLowerCase();
        const categoryMatches =
            category === "All" ||
            products[i].category === category;
        const nameMatches =
            productName.includes(searchWord);

        if (categoryMatches && nameMatches) {
            result.push(products[i]);
        }
    }

    return (
        <div className="page-content">
            <h1>Products</h1>

            <input
                className="search-box"
                type="text"
                placeholder="Search products"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
            />

            <select
                className="category-filter"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
            >
                <option value="All">All Categories</option>
                <option value="Pens">Pens</option>
                <option value="Pencils">Pencils</option>
                <option value="Notebooks">Notebooks</option>
                <option value="Erasers">Erasers</option>
                <option value="Sharpeners">Sharpeners</option>
                <option value="Markers">Markers</option>
                <option value="Highlighters">Highlighters</option>
                <option value="Files">Files</option>
                <option value="Folders">Folders</option>
                <option value="Art Supplies">Art Supplies</option>
                <option value="School Accessories">
                    School Accessories
                </option>
            </select>

            {result.length > 0 ? (
                <div className="product-list">
                    {result.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            addToCart={props.addToCart}
                        />
                    ))}
                </div>
            ) : (
                <p>No products found.</p>
            )}
        </div>
    );
}

export default Products;
