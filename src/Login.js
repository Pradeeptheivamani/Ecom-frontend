import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import { Button } from '@mui/material';
import axios from 'axios';
import API_BASE_URL from './api';
import { useNavigate } from 'react-router'; 

const Login = () => {
  const [value, setValue] = useState({
    name: '',
    email: '',
    pass: ''
  });


  const navigate = useNavigate();

  const handle = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE_URL}/addUsers`, value);
      console.log(res.data);
      if (res.data.success) {
        alert('user saved successfully');
        setValue({ name: '', email: '', pass: '' });
        navigate('/shop');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Paper elevation={20} style={{ margin: '25%', marginTop: '5%', borderRadius: '25px', padding: '15px' }}>
      <div style={{ marginLeft: '35%' }}>
        <h1 style={{ marginLeft: '15%' }}>Login</h1>
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <TextField
            name="name"
            value={value.name}
            onChange={handle}
            style={{ marginBottom: '2%' }}
            type="text"
            label="User Name"
          /><br />
          <TextField
            name="email"
            value={value.email}
            onChange={handle}
            style={{ marginBottom: '2%' }}
            type="email"
            label="Email"
          /><br />
          <TextField
            name="pass"
            value={value.pass}
            onChange={handle}
            style={{ marginBottom: '2%' }}
            type="password"
            label="Password"
          /><br />
          <center>
           
           <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5%' }}>
  <Button
    type="submit"
    variant="contained"
    sx={{
      backgroundColor: 'black',
      color: 'white',
      '&:hover': {
        backgroundColor: '#333',
      },
    }}
  >
    Login
  </Button>

  <span>/</span>

  <Button
    type="button"
    variant="outlined"
    onClick={() => navigate('/register')}
    sx={{
      color: 'black',
      borderColor: 'black',
      '&:hover': {
        borderColor: '#333',
        backgroundColor: '#f5f5f5',
      },
    }}
  >
    Sign Up
  </Button>
</div>

          </center>
        </form>
      </div>
    </Paper>
  );
};

export default Login;
