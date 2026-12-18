
import { useState, useEffect } from "react";

function MyServices() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingService, setEditingService] = useState(null);

    const [editForm, setEditForm] = useState({
        title: "",
        description: "",
        category: "",
        price: "",
        location: ""
    });

    async function fetchMyServices() {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/services/my-services",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch services");
            }

            setServices(data.services || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(serviceId) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this service?"
        );

        if (!confirmed) return;

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/api/services/${serviceId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete service");
            }

            setServices((previousServices) =>
                previousServices.filter(
                    (service) => service._id !== serviceId
                )
            );
        } catch (err) {
            setError(err.message);
        }
    }

    function handleEdit(service) {
        setEditingService(service._id);

        setEditForm({
            title: service.title,
            description: service.description,
            category: service.category,
            price: service.price,
            location: service.location
        });
    }

    function handleEditChange(event) {
        setEditForm({
            ...editForm,
            [event.target.name]: event.target.value
        });
    }

    async function handleUpdate(serviceId) {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/api/services/${serviceId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        ...editForm,
                        price: Number(editForm.price)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to update service");
            }

            setServices((previousServices) =>
                previousServices.map((service) =>
                    service._id === serviceId
                        ? {
                            ...service,
                            ...editForm,
                            price: Number(editForm.price)
                        }
                        : service
                )
            );

            setEditingService(null);
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        fetchMyServices();
    }, []);

    if (loading) return <p>Loading your services...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="my-services">
            <h1>My Services</h1>
            <p>Manage the services you have listed on ServiceHub.</p>

            <h2>Total Services: {services.length}</h2>

            {services.length === 0 ? (
                <p>You haven't created any services yet.</p>
            ) : (
                <div className="services-grid">
                    {services.map((service) => (
                        <div className="service-card" key={service._id}>
                            {editingService === service._id ? (
                                <div className="edit-form">
                                    <h3>Edit Service</h3>

                                    <input
                                        name="title"
                                        value={editForm.title}
                                        onChange={handleEditChange}
                                        placeholder="Service title"
                                    />

                                    <textarea
                                        name="description"
                                        value={editForm.description}
                                        onChange={handleEditChange}
                                        placeholder="Description"
                                    />

                                    <select
                                        name="category"
                                        value={editForm.category}
                                        onChange={handleEditChange}
                                    >
                                        <option value="Electrician">Electrician</option>
                                        <option value="Plumber">Plumber</option>
                                        <option value="Carpenter">Carpenter</option>
                                        <option value="AC Repair">AC Repair</option>
                                        <option value="Cleaning">Cleaning</option>
                                        <option value="Painting">Painting</option>
                                        <option value="Other">Other</option>
                                    </select>

                                    <input
                                        name="price"
                                        type="number"
                                        min="0"
                                        value={editForm.price}
                                        onChange={handleEditChange}
                                        placeholder="Price"
                                    />

                                    <input
                                        name="location"
                                        value={editForm.location}
                                        onChange={handleEditChange}
                                        placeholder="Location"
                                    />

                                    <button
                                        onClick={() => handleUpdate(service._id)}
                                    >
                                        Save Changes
                                    </button>

                                    <button
                                        onClick={() => setEditingService(null)}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    <p>Category: {service.category}</p>
                                    <p>Price: ₹{service.price}</p>
                                    <p>Location: {service.location}</p>
                                    <p>Status: {service.isActive ? "Active" : "Inactive"}</p>

                                    <button onClick={() => handleEdit(service)}>
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(service._id)}
                                    >
                                        Delete
                                    </button>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyServices;
