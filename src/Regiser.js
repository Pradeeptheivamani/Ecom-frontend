import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import { Button } from '@mui/material';
import axios from 'axios';
import API_BASE_URL from './api';
import { useNavigate } from 'react-router';

const Register = () => {
  const [value, setValue] = useState({
    name: '',
    email: '',
    pass: '',
    phone: ''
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
        alert('Registered successfully! Please login.');
        setValue({ name: '', email: '', pass: '', phone: '' });
        navigate('/login');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Paper elevation={20} style={{ margin: '25%', marginTop: '5%', borderRadius: '25px', padding: '15px' }}>
      <div style={{ marginLeft: '35%' }}>
        <h1 style={{ marginLeft: '12%' }}>Register</h1>
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <TextField
            name="name"
            value={value.name}
            onChange={handle}
            style={{ marginBottom: '2%' }}
            type="text"
            label="Full Name"
            required
          /><br />
          <TextField
            name="email"
            value={value.email}
            onChange={handle}
            style={{ marginBottom: '2%' }}
            type="email"
            label="Email"
            required
          /><br />
          <TextField
            name="phone"
            value={value.phone}
            onChange={handle}
            style={{ marginBottom: '2%' }}
            type="tel"
            label="Phone Number"
            required
          /><br />
          <TextField
            name="pass"
            value={value.pass}
            onChange={handle}
            style={{ marginBottom: '2%' }}
            type="password"
            label="Password"
            required
          /><br />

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
              Register
            </Button>

            <span>/</span>

            <Button
              type="button"
              variant="outlined"
              onClick={() => navigate('/login')}
              sx={{
                color: 'black',
                borderColor: 'black',
                '&:hover': {
                  borderColor: '#333',
                  backgroundColor: '#f5f5f5',
                },
              }}
            >
              Login
            </Button>
          </div>
        </form>
      </div>
    </Paper>
  );
};

export default Register;
