import { useNavigate } from "react-router-dom";

import "../App.css";

function Login() {

    const navigate = useNavigate();

    const handleLogin = (e) => {

        e.preventDefault();

        // Temporary navigation for UI testing.
        // Real authentication comes in Phase 2.

        navigate("/dashboard");

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>EmployeeHub</h1>

                <p>
                    Employee Management System
                </p>

                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Enter email"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter password"
                        required
                    />

                    <button
                        type="submit"
                        className="primary-btn"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;