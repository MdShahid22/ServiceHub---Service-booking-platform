
import { useState, useEffect } from "react";

function ProviderDashboard() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function fetchBookings() {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/bookings/provider",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch bookings");
            }

            setBookings(data.bookings || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBookings();
    }, []);

    if (loading) {
        return <p>Loading provider dashboard...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="provider-dashboard">
            <h1>Provider Dashboard</h1>
            <p>Manage your service bookings here.</p>

            <h2>Total Bookings: {bookings.length}</h2>

            {/* Booking cards will be added next */}
        </div>
    );
}

export default ProviderDashboard;
