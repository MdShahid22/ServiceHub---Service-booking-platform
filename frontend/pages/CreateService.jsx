
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateService() {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        price: "",
        location: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/services",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        ...formData,
                        price: Number(formData.price)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to create service");
            }

            setMessage("Service created successfully!");

            setTimeout(() => {
                navigate("/services");
            }, 1200);

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-page">
            <h1>Create a Service</h1>
            <p>List your service on ServiceHub.</p>

            <form onSubmit={handleSubmit}>
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Electrician">Electrician</option>
                    <option value="Plumber">Plumber</option>
                    <option value="Carpenter">Carpenter</option>
                    <option value="AC Repair">AC Repair</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Painting">Painting</option>
                    <option value="Other">Other</option>
                </select>

                <textarea
                    name="description"
                    placeholder="Describe your service"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />

                <input
                    name="category"
                    placeholder="Category (e.g. Plumber)"
                    value={formData.category}
                    onChange={handleChange}
                    required
                />

                <input
                    name="price"
                    type="number"
                    min="0"
                    placeholder="Price in ₹"
                    value={formData.price}
                    onChange={handleChange}
                    required
                />

                <input
                    name="location"
                    placeholder="Your service location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Service"}
                </button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}

export default CreateService;
