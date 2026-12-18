import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Login from "./pages/Login";
import About from "./pages/About";
import Booking from "./pages/Booking";
import Register from "./pages/Register";
import MyBookings from "./pages/MyBookings";
import ProviderDashboard from "./pages/ProviderDashboard";
import CreateService from "./pages/CreateService";
import MyServices from "./pages/MyServices";



function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/login" element={<Login />} />
                <Route path="/about" element={<About />} />
                <Route path="/booking/:serviceId" element={<Booking />} />
                <Route path="/register" element={<Register />} />
                <Route path="/my-bookings" element={<MyBookings />} />
                <Route path="/provider-dashboard" element={<ProviderDashboard />} />
                <Route path="/create-service" element={<CreateService />} />
                <Route path="/my-services" element={<MyServices />} />
                
                
            </Routes>
        </>
    );
}

export default App;