import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const response = await login({
                email,
                password,
            });

            localStorage.setItem(
                "access_token",
                response.access_token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.user)
            );

            alert("Login Successful!");

            navigate("/dashboard");
        }
        catch (error) {
            console.error(error);
            alert("Invalid Email or Password");
        }
    };

    return (
        <div>
            <h1>Login</h1>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={handleLogin}>
                Login
            </button>
        </div>
    );
}