import Login from './Login';
import Signup from './Signup';
import Profile from './Profile';
import ForgotPassword from './ForgotPassword';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import RequestResetToken from './RequestRestToken';

function App() {
    return (
        <BrowserRouter>
    
            <Routes>
                 <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/forgotpassword" element={<ForgotPassword />} />
                        <Route path="/reset-password" element={<RequestResetToken />} />

            </Routes>
        </BrowserRouter>
        
        
    );
}   
export default App ;
