import React, { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "./api";
import "./Category.css";
import { useNavigate } from "react-router";

const Category = () => {
    const [cot, setCot] = useState([]);
    const navi = useNavigate();

    useEffect(() => {
        axios.get(`${API_BASE_URL}/addProducts`)
            .then((res) => {
                setCot(res.data);
            })
            .catch((err) => console.log(err));
    }, []);

    const categories = Object.values(
        cot.reduce((acc, item) => {
           
            const catName = (item.category || item.Category || "").trim().toLowerCase();
            if (catName && !acc[catName]) {
                acc[catName] = {
                    name: catName,
                    image: item.image
                };
            }
            return acc;
        }, {})
    );

    const handle = (categoryName) => {
        navi(`/shop?category=${encodeURIComponent(categoryName)}`);
    };

    return (
        <div className="category-container">
            <h1>Shop by Category</h1>

            <div className="category-grid">
                {categories.map((item) => (
                    <div
                        className="category-card"
                        key={item.name}
                        onClick={() => handle(item.name)}
                        style={{ cursor: "pointer" }}
                    >
                        {item.image && (
                            <img
                                src={item.image}
                                alt={item.name}
                            />
                        )}
                        <p>{item.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Category;
