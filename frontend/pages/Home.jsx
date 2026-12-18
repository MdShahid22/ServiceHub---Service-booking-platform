
import { Link } from "react-router-dom";

function Home() {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const isProvider = user?.role === "provider";

    return (
        <div className="home">
            <section className="hero">
                {isProvider ? (
                    <>
                        <h1>
                            Welcome to ServiceHub
                            <br />
                            Grow Your Service Business
                        </h1>

                        <p>
                            Offer your services and connect
                            with customers in your area.
                        </p>

                        <Link
                            to="/create-service"
                            className="explore-btn"
                        >
                            Create a Service
                        </Link>
                    </>
                ) : (
                    <>
                        <h1>
                            Find Trusted Professionals
                            <br />
                            For Your Home
                        </h1>

                        <p>
                            Book reliable plumbers, electricians,
                            cleaners and more — all in one place.
                        </p>

                        <Link
                            to="/services"
                            className="explore-btn"
                        >
                            Explore Services
                        </Link>
                    </>
                )}
            </section>
        </div>
    );
}

export default Home;
