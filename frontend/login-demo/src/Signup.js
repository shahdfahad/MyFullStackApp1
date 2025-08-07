import React, { useState } from 'react';
import { Link } from 'react-router-dom';


function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        //does the passwords match?
        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;

        }
    try {
        const res = await fetch('/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            // does the names mathch?
            body: JSON.stringify({ name, email, password, confirmPassword }),
        });
        const data = await res.json();
        if (res.ok) {
            alert('Signup successful');
            console.log('User data:', data);
            window.location.href = '/login';
        } else {
            alert('Signup failed: ' + data.message|| data.error);
        }
    } catch (error) {
        console.error('Error during signup:', error);
        alert('An error occurred during signup. Please try again.');
    }
};
    return (
        <div>
        
            <div className="login-container">
                <h2>Create Account</h2>
                <p className="subtitle">Join us today!</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Name:</label>
                        <input 
                        type="text"
                        id="name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input 
                        type="email" 
                        id="email" 
                      
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input 
                        type="password" 
                        id="password" 
                       
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password:</label>
                        <input 
                        type="password" 
                        id="confirmPassword" 
                       
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)} required />
                    </div>
                    <button type="submit">Sign Up</button>
                </form >
                    <p className="login-prompt">
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
            </div>

        </div>
    );
    }

export default Signup;