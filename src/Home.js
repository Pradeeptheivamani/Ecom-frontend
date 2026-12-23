import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import axios from "axios";
import API_BASE_URL from "./api";
import { CardMedia, Typography, Box } from "@mui/material";

const Home = () => {
    const [count, setCount] = useState([]);

    useEffect(() => {
        axios.get(`${API_BASE_URL}/addProducts`)
            .then((res) => {
                setCount(res.data);
            });
    }, []);

    return (
        <>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: 3,
                    marginTop: 3,
                    padding: 2,
                    backgroundColor:'white'
                }}
            >

                {count.map((item) => (
                    <Box
                        key={item._id}
                        sx={{
                            textAlign: 'center',
                            padding: 2
                        }}
                    >

                  <Link to='/Shop'>     <CardMedia
                            component="img"
                            height="160"
                            image={item.image}
                            alt={item.name}
                            sx={{
                                objectFit: 'contain',
                                backgroundColor:'WHITE',
                                borderRadius:"10px",
                                width:"100%"
                            }}
                        />

                        <Typography
                            variant="subtitle1"
                            sx={{ fontWeight: 700, mt: 1 }}
                        >
                            {item.name}
                        </Typography>
</Link>
                    </Box>
                ))}

            </Box>
        </>
    );
};

export default Home;