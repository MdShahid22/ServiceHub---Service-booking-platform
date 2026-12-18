
import { useState, useEffect } from "react";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function fetchBookings() {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/bookings/my-bookings",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch bookings");
            }

            setBookings(data.bookings || []);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBookings();
    }, []);

    async function handleCancel(bookingId) {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/api/bookings/${bookingId}/cancel`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Cancellation failed");
            }

            await fetchBookings();

        } catch (error) {
            alert(error.message);
        }
    }

    if (loading) {
        return (
            <div className="my-bookings-page">
                <p>Loading your bookings...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="my-bookings-page">
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="my-bookings-page">

            <h2>My Bookings</h2>

            <p className="my-bookings-subtitle">
                View and manage your service bookings.
            </p>

            {bookings.length === 0 ? (
                <p className="no-bookings">
                    You haven't made any bookings yet.
                </p>
            ) : (
                <div className="bookings-container">

                    {bookings.map((booking) => (
                        <div className="booking-card" key={booking._id}>

                            <h3>
                                {booking.service?.title || "Service"}
                            </h3>

                            <p>
                                <strong>Date:</strong>{" "}
                                {new Date(booking.bookingDate).toLocaleDateString()}
                            </p>

                            <p>
                                <strong>Address:</strong>{" "}
                                {booking.address}
                            </p>

                            <p>
                                <strong>Status:</strong>
                            </p>

                            <span className={`booking-status status-${booking.status}`}>
                                {booking.status}
                            </span>

                            <p>
                                <strong>Requirements:</strong>{" "}
                                {booking.notes || "None"}
                            </p>

                            {booking.status !== "completed" &&
                             booking.status !== "cancelled" &&
                             booking.status !== "rejected" && (
                                <button
                                    className="cancel-booking-btn"
                                    onClick={() => handleCancel(booking._id)}
                                >
                                    Cancel Booking
                                </button>
                            )}

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default MyBookings;
