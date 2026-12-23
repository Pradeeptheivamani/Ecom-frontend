
import React, { useState, useEffect } from "react";
import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    Box,
    IconButton
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";

const Wishlist = () => {

    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("wishlist")) || [];
        setWishlist(data);
    }, []);

    const removeWishlist = (id) => {
        const updated = wishlist.filter((item) => item._id !== id);

        setWishlist(updated);
        localStorage.setItem("wishlist", JSON.stringify(updated));
    };

    return (
        <Box sx={{ padding: { xs: 2, md: 4 }, maxWidth: "1200px", margin: "auto" }}>

            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
                My Wishlist
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 4 }}>
                Your favourite products are saved here.
            </Typography>

            {wishlist.length === 0 ? (

                <Box sx={{ textAlign: "center", mt: 10 }}>
                    <FavoriteIcon sx={{ fontSize: 60, color: "#ddd" }} />
                    <Typography variant="h6" sx={{ mt: 2 }}>
                        Your Wishlist is Empty
                    </Typography>
                    <Typography color="text.secondary">
                        Add your favourite products from Shop.
                    </Typography>
                </Box>

            ) : (

                <Box sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "flex-start",
                    gap: 3
                }}>

                    {wishlist.map((item) => (

                        <Card
                            key={item._id}
                            sx={{
                                width: { xs: "100%", sm: 260 },
                                borderRadius: 3,
                                overflow: "hidden",
                                position: "relative",
                                boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                                transition: "0.3s",
                                "&:hover": {
                                    transform: "translateY(-6px)",
                                    boxShadow: "0 8px 22px rgba(0,0,0,0.15)"
                                }
                            }}
                        >

                            <IconButton
                                onClick={() => removeWishlist(item._id)}
                                sx={{
                                    position: "absolute",
                                    top: 10,
                                    right: 10,
                                    zIndex: 2,
                                    backgroundColor: "white",
                                    "&:hover": {
                                        backgroundColor: "#ffe5e5"
                                    }
                                }}
                            >
                                <FavoriteIcon color="error" />
                            </IconButton>

                            <CardMedia
                                component="img"
                                height="190"
                                image={item.image}
                                alt={item.name}
                                sx={{
                                    objectFit: "contain",
                                    padding: 2,
                                    backgroundColor: "#f8f9fa"
                                }}
                            />

                            <CardContent sx={{ p: 2.5 }}>

                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: "bold",
                                        fontSize: "17px",
                                        mb: 1
                                    }}
                                >
                                    {item.name}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{
                                        mb: 2,
                                        height: 60,
                                        overflow: "hidden"
                                    }}
                                >
                                    {item.description}
                                </Typography>

                                <Typography
                                    variant="h6"
                                    color="primary"
                                    sx={{ fontWeight: "bold" }}
                                >
                                    ₹{item.price}
                                </Typography>

                            </CardContent>

                        </Card>

                    ))}

                </Box>

            )}

        </Box>
    );
};

export default Wishlist;
