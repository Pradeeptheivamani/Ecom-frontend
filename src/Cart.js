import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Box, Typography, Button, IconButton, Divider, Drawer } from "@mui/material";
import { FiTrash2, FiX } from "react-icons/fi";

const Cart = ({ open, onClose }) => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();
  const isDrawerMode = open !== undefined;

  useEffect(() => {
    if (!isDrawerMode || open) {
      const data = JSON.parse(localStorage.getItem("cart")) || [];
      const formattedData = data.map((item) => ({
        ...item,
        quantity: item.quantity || 1,
      }));
      setCartItems(formattedData);
    }
  }, [isDrawerMode, open]);

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigate("/Shop");
    }
  };

  const updateCart = (updatedList) => {
    setCartItems(updatedList);
    localStorage.setItem("cart", JSON.stringify(updatedList));
  };

  const handleQuantityChange = (id, delta) => {
    const updated = cartItems.map((item) => {
      if (item._id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    updateCart(updated);
  };

  const handleDelete = (id) => {
    const updated = cartItems.filter((item) => item._id !== id);
    updateCart(updated);
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const cartContent = (
    <>
      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pb: 2,
            width: "100%",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 500, letterSpacing: 1.5, fontSize: "1rem" }}
          >
            CART
          </Typography>
          <IconButton
            onClick={handleClose}
            sx={{
              backgroundColor: "#000",
              color: "#fff",
              borderRadius: 1,
              p: 0.8,
              "&:hover": { backgroundColor: "#333" },
            }}
          >
            <FiX size={18} />
          </IconButton>
        </Box>

        <Divider />

        {/* Cart Items List */}
        <Box
          sx={{
            mt: 2,
            maxHeight: isDrawerMode ? "65vh" : "none",
            overflowY: isDrawerMode ? "auto" : "visible",
          }}
        >
          {cartItems.length === 0 ? (
            <Typography sx={{ textAlign: "center", mt: 5, mb: 5, color: "gray" }}>
              Your cart is empty.
            </Typography>
          ) : (
            cartItems.map((item) => (
              <Box
                key={item._id}
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 2,
                  py: 2.5,
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
            
                <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                  <IconButton
                    size="small"
                    onClick={() => handleDelete(item._id)}
                    sx={{
                      backgroundColor: "#000",
                      color: "#fff",
                      borderRadius: 0.5,
                      p: 0.5,
                      mr: 0.5,
                      "&:hover": { backgroundColor: "#333" },
                    }}
                  >
                    <FiTrash2 size={14} />
                  </IconButton>
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.name}
                    sx={{
                      width: 75,
                      height: 85,
                      objectFit: "contain",
                      backgroundColor: "#f9f9f9",
                      borderRadius: 1,
                    }}
                  />
                </Box>

               
                <Box sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 500, lineHeight: 1.3, mb: 1.5 }}
                  >
                    {item.name}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid #e0e0e0",
                        borderRadius: 1,
                        px: 1,
                        py: 0.2,
                      }}
                    >
                      <Button
                        size="small"
                        onClick={() => handleQuantityChange(item._id, -1)}
                        sx={{ minWidth: 24, color: "#000", p: 0 }}
                      >
                        -
                      </Button>
                      <Typography sx={{ mx: 1.5, fontSize: "0.85rem" }}>
                        {item.quantity}
                      </Typography>
                      <Button
                        size="small"
                        onClick={() => handleQuantityChange(item._id, 1)}
                        sx={{ minWidth: 24, color: "#000", p: 0 }}
                      >
                        +
                      </Button>
                    </Box>

                 
                    <Typography sx={{ fontWeight: 500, fontSize: "0.95rem" }}>
                      ₹{Number(item.price) * item.quantity}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))
          )}
        </Box>
      </Box>


      <Box sx={{ pt: 2, borderTop: "1px solid #e3dbdbff" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
            
          }}
        >
          <Typography
            sx={{ fontSize: "0.85rem", letterSpacing: 1.5, fontWeight: 500 }}
          >
            SUBTOTAL
          </Typography>
          <Typography sx={{ fontWeight: 600, fontSize: "1rem" }}>
            ₹{subtotal}
          </Typography>
        </Box>

        <Button
          fullWidth
          variant="contained"
          disabled={cartItems.length === 0}
          onClick={() => alert(`Order placed for ₹${subtotal}!`)}
          sx={{
            backgroundColor: "#000",
            color: "#fff",
            py: 1.4,
            borderRadius: 0,
            letterSpacing: 1.5,
            fontWeight: 600,
            "&:hover": { backgroundColor: "#222" },
          }}
        >
          PLACE ORDER
        </Button>
      </Box>
    </>
  );

  if (!isDrawerMode) {
    return (
      <Box
        sx={{
          maxWidth: 680,
          mx: "auto",
          my: 5,
          p: { xs: 2, sm: 3 },
          backgroundColor: "#fff",
          borderRadius: 2,
          boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {cartContent}
      </Box>
    );
  }

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 420 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          p: 3,
          boxSizing: "border-box",
        },
      }}
    >
      {cartContent}
    </Drawer>
  );
};

export default Cart;
