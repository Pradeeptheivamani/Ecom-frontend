import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./AddProduct.css";
import axios from "axios";
import API_BASE_URL from "./api";

const AddProduct = () => {
  const [Product, setProduct] = useState({
    name: sessionStorage.getItem("name") || "",
    category: sessionStorage.getItem("category") || "",
    price: sessionStorage.getItem("price") || "",
    discountPrice: sessionStorage.getItem("discountPrice") || "",
    offerPercentage: sessionStorage.getItem("offerPercentage") || "",
    ratings: sessionStorage.getItem("ratings") || "",
    ratingUser: sessionStorage.getItem("ratingUser") || "",
    image: sessionStorage.getItem("image") || "",
    description: sessionStorage.getItem("description") || "",
    stock: sessionStorage.getItem("stock") || "",
  });

  const handleChange = (e) => {
    setProduct({ ...Product, [e.target.name]: e.target.value });
    sessionStorage.setItem(e.target.name, e.target.value);
  };
 
  const handleSubmit=()=>{
    axios.post(`${API_BASE_URL}/addProducts`, Product)
  }
  return (
    <>
      <div className="textField">
        <TextField onChange={handleChange} value={Product.name} name="name" label="Product Name" />
        <TextField onChange={handleChange} value={Product.category} name="category" label="Category" />
        <TextField onChange={handleChange} value={Product.price} name="price" label="Price" />
        <TextField onChange={handleChange} value={Product.discountPrice} name="discountPrice" label="DiscountedPrice" />
        <TextField onChange={handleChange} value={Product.offerPercentage} name="offerPercentage" label="OfferPercentage" />
      </div>
      <div className="textField">
        <TextField onChange={handleChange} value={Product.ratings} name="ratings" label="Ratings" />
        <TextField onChange={handleChange} value={Product.ratingUser} name="ratingUser" label="RatingUsers" />
        <TextField onChange={handleChange} value={Product.image} name="image" label="Image" />
        <TextField onChange={handleChange} value={Product.description} name="description" label="Description" />
        <TextField onChange={handleChange} value={Product.stock} name="stock" label="Stock" />
      </div>
      <div className="buttonTextField">
        <Button variant="contained" style={{backgroundColor:"black",color:"white"}} onClick={handleSubmit}>ADD Product</Button>
      </div>
    </>
  );
};

export default AddProduct;

