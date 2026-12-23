import React, { useEffect, useState } from "react";
import "./Shop.css";
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  Button,
  IconButton,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

const Shop = () => {
  const [show, setShow] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Load existing cart items from localStorage so previous items don't get overwritten
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  });

  const selectedCategory = searchParams.get("category");
  const selectedSearch = searchParams.get("search") || "";

  useEffect(() => {
    axios
      .get("http://localhost:5000/addProducts")
      .then((res) => {
        setShow(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (item) => {
    const exists = wishlist.some((product) => product._id === item._id);
    if (exists) {
      setWishlist(wishlist.filter((product) => product._id !== item._id));
    } else {
      setWishlist([...wishlist, item]);
    }
  };

  const filteredProducts = show.filter((item) => {
    const catName = item.category || item.Category;
    const matchCategory = selectedCategory
      ? catName?.toLowerCase() === selectedCategory.toLowerCase()
      : true;
    const matchSearch = item.name
      ?.toLowerCase()
      .includes(selectedSearch.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Add item (or increase quantity if already in cart) and navigate to /cart
  const hanle = (item) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemExists = existingCart.some((prod) => prod._id === item._id);

    let updatedCart;
    if (itemExists) {
      updatedCart = existingCart.map((prod) =>
        prod._id === item._id
          ? { ...prod, quantity: (prod.quantity || 1) + 1 }
          : prod
      );
    } else {
      updatedCart = [...existingCart, { ...item, quantity: 1 }];
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    navigate("/cart");
  };

  return (
    <Box sx={{ padding: { xs: 2, md: 4 }, maxWidth: "1200px", margin: "0 auto" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <h2 className="font">
          {selectedCategory ? selectedCategory : "Trending Category"}
        </h2>
        {selectedCategory && (
          <Button
            variant="outlined"
            size="small"
            onClick={() => setSearchParams({})}
          >
            Show All Products
          </Button>
        )}
      </Box>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 6,
          marginTop: 3,
        }}
      >
        {filteredProducts.map((item) => (
          <Card
            key={item._id}
            sx={{
              width: 260,
              display: "flex",
              flexDirection: "column",
              borderRadius: 2.5,
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              position: "relative",
              transition: "transform 0.2s",
              "&:hover": { transform: "translateY(-4px)" },
            }}
          >
            <IconButton
              onClick={() => toggleWishlist(item)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                zIndex: 2,
                backgroundColor: "white",
              }}
            >
              {wishlist.some((product) => product._id === item._id) ? (
                <FavoriteIcon color="error" />
              ) : (
                <FavoriteBorderIcon />
              )}
            </IconButton>

            {item.offerPercentage && (
              <Chip
                label={item.offerPercentage}
                color="error"
                size="small"
                sx={{
                  position: "absolute",
                  top: 10,
                  left: 10,
                  fontSize: "0.72rem",
                  height: 22,
                  fontWeight: "bold",
                  textTransform: "uppercase",
                }}
              />
            )}

            <CardMedia
              component="img"
              height="160"
              image={item.image}
              alt={item.name}
              sx={{
                objectFit: "contain",
                padding: 2,
                backgroundColor: "#f8f9fa",
              }}
            />

            <CardContent
              sx={{
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                p: 2,
                "&:last-child": { pb: 2 },
              }}
            >
              <Typography
                variant="subtitle1"
                component="div"
                sx={{ fontWeight: 700, mb: 0.5 }}
              >
                {item.name}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mb: 1.5,
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  lineHeight: 1.4,
                  minHeight: "4.2em",
                }}
              >
                {item.description}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: "auto",
                  mb: 1.5,
                }}
              >
                <Typography
                  variant="h6"
                  color="primary"
                  sx={{ fontWeight: "bold", fontSize: "1.1rem" }}
                >
                  ₹{item.price}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    backgroundColor: "#388e3c",
                    color: "white",
                    px: 1,
                    py: 0.3,
                    borderRadius: 1,
                    fontWeight: "bold",
                  }}
                >
                  ★ {item.ratings}
                </Typography>
              </Box>

              <Button
                variant="outlined"
                color="secondary"
                style={{ backgroundColor: "black", color: "white" }}
                fullWidth
                onClick={() => hanle(item)}
              >
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Shop;
