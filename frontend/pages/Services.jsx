
import { useState, useEffect } from "react";
import ServiceCard from "../components/ServiceCard";

function Services() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:5000/api/services")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch services");
                }
                return response.json();
            })
            .then((data) => {
                setServices(data.services || []);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    }, []);

    return (
        <section className="services">
            <h2>Our Services</h2>

            <p className="services-subtitle">
                Choose the service you need.
            </p>

            {loading && <p>Loading services...</p>}
            {error && <p>{error}</p>}

            <div className="service-container">
                {services.map((service) => (
                    <ServiceCard
                        key={service._id}
                        serviceId={service._id}
                        name={service.title}
                        description={service.description}
                        price={`₹${service.price}`}
                    />
                ))}
            </div>
        </section>
    );
}

export default Services;
