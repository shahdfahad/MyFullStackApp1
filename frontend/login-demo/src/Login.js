import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Signup.css';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('email', email);
                localStorage.setItem('name', data.name);
                alert('Login successful');
                console.log('User data:', data);
                window.location.href = '/profile';
            } else {
                alert('Login failed: ' + data.message);
            }
        } catch (error) {
            console.error('Error during login:', error);
            alert('An error occurred during login. Please try again.');
        }

       
        setEmail('');
        setPassword('');
    };

    return (
        <>
        
    
            <div className="login-container">
                <h2>Welcome!</h2>
                <p className="subtitle">Login to continue</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Login</button>
                  <p>
                        <Link to="/reset-password" className= "forgot-link"> Forgot passowrd? </Link>
                      </p>
                    <p className="signup">
                        Don't have an account? <Link to="/signup" className="signup-link">Sign up</Link>
                    </p>
                    
                </form>
            </div>
        </>
    );
}

export default Login;
