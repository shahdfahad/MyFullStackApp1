import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function handleLogout() {
    alert('You have been logged out successfully');
    localStorage.clear();
    window.location.href = '/login';
}

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const handleDeleteAccount = async () => {
        if (window.confirm("Are you sure you want to delete your account?")) {
            try {
                const token = localStorage.getItem('token');
                console.log("Token being sent:", token);
                await axios.delete('/profile/delete-account', {
                    headers: { Authorization: `Bearer ${token}` },
                });

                alert("Account Deleted");
                localStorage.clear();
                navigate('/signup');
            } catch (error) {
                console.error("Delete Account Error:", error);
                alert("Failed to delete account");
            }
        }
    };

    useEffect(() => {
        const email = localStorage.getItem('email');
        const token = localStorage.getItem('token');
        if (!email || !token) {
            alert('Please login to view your profile');
            navigate('/login');
            return;
        }

        axios
            .get(`/profile?email=${email}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((response) => {
                setUser(response.data);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error fetching user data:', error);
                alert('Failed to fetch profile data. Please try again.');
                handleLogout();
            });
    }, [navigate]);

    if (loading) {
        return (
            <div className="profile-container">
                <p className="loading-text">Loading Profile...</p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="profile-container">
                <p className="error-text">Profile not found</p>
            </div>
        );
    }

    return (
        <div className="profile-container">
            <h2 className="profile-header"> My Profile</h2>

            <h2 className="Email">Email:</h2>
            <p className="profile-email">{user?.email}</p>

            <h2 className="Date">Joined:</h2>
            <p className="profile-date">
                {user?.joinedDate
                    ? new Date(user.joinedDate).toLocaleDateString()
                    : 'Date not available'}
            </p>

            <button onClick={handleLogout} className="logout-button">
                Logout
            </button>

           
            <button onClick={handleDeleteAccount} className="delete-button">
                Delete Account
            </button>
        </div>
    );
}

export default Profile;
