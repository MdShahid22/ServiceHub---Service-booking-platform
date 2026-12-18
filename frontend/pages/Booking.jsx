
import { useParams, useLocation } from "react-router-dom";
import { useState } from "react";

function Booking() {
    const { serviceId } = useParams();
    const location = useLocation();

    const { serviceName, price } = location.state || {};

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function handleBooking(event) {
        event.preventDefault();

        setError("");
        setSuccess("");

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                throw new Error("Please login before booking a service.");
            }

            if (!serviceId) {
                throw new Error("Service ID is missing. Please select a service again.");
            }

            const formData = new FormData(event.target);

            const date = formData.get("date");

            const bookingDetails = {
                serviceId: serviceId,
                bookingDate: new Date(`${date}T12:00:00`).toISOString(),
                address: formData.get("address"),
                notes: formData.get("requirements")
            };

            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/bookings",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(bookingDetails)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Booking failed");
            }

            setSuccess("Your booking has been created successfully!");

            event.target.reset();

            console.log("Saved Booking:", data.booking);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="booking-page">
            <h2>Book Your Service</h2>

            <p>Selected Service:</p>

            <h3>{serviceName || "Selected Service"}</h3>
            <p>{price}</p>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {success && (
                <p style={{ color: "green" }}>{success}</p>
            )}

            <form onSubmit={handleBooking}>
                <input
                    type="text"
                    name="address"
                    placeholder="Enter your address"
                    required
                />

                <input
                    type="date"
                    name="date"
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                />

                <textarea
                    name="requirements"
                    placeholder="Describe your requirements"
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Booking..." : "Confirm Booking"}
                </button>
            </form>
        </div>
    );
}

export default Booking;
