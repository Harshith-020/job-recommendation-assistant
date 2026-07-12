import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
    Container,
    Box,
    Card,
    CardContent,
    TextField,
    Button,
    Typography,
    Link,
    Alert,
    CircularProgress,
} from "@mui/material";
import { login } from "../services/authService";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!email || !password) {
            setError("Please fill in all fields.");
            return;
        }
        setLoading(true);
        try {
            const response = await login({ email, password });
            localStorage.setItem("access_token", response.access_token);
            localStorage.setItem("user", JSON.stringify(response.user));
            navigate("/dashboard");
        } catch (err: any) {
            console.error(err);
            setError(
                err.response?.data?.detail || "Invalid email or password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #6366f1 0%, #14b8a6 100%)",
                py: 4,
            }}
        >
            <Container maxWidth="xs">
                <Card
                    sx={{
                        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
                        borderRadius: "20px",
                        overflow: "hidden",
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255, 255, 255, 0.5)",
                    }}
                >
                    <CardContent sx={{ p: 4 }}>
                        <Box sx={{ mb: 3, textAlign: "center" }}>
                            <Typography
                                variant="h4"
                                component="h1"
                                sx={{
                                    fontWeight: 800,
                                    color: "#6366f1",
                                    letterSpacing: "-0.5px",
                                    mb: 1,
                                }}
                            >
                                Welcome Back
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Sign in to check your job recommendations
                            </Typography>
                        </Box>

                        {error && (
                            <Alert severity="error" sx={{ mb: 3, borderRadius: "10px" }}>
                                {error}
                            </Alert>
                        )}

                        <form onSubmit={handleLogin}>
                            <TextField
                                fullWidth
                                label="Email Address"
                                variant="outlined"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                placeholder="you@example.com"
                            />
                            <TextField
                                fullWidth
                                label="Password"
                                variant="outlined"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                sx={{ mb: 3, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                            />
                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                type="submit"
                                disabled={loading}
                                sx={{
                                    py: 1.5,
                                    fontWeight: 600,
                                    textTransform: "none",
                                    borderRadius: "10px",
                                    backgroundColor: "#6366f1",
                                    boxShadow: "0 4px 15px rgba(99, 102, 241, 0.2)",
                                    "&:hover": {
                                        backgroundColor: "#4f46e5",
                                    },
                                }}
                            >
                                {loading ? (
                                    <CircularProgress size={24} color="inherit" />
                                ) : (
                                    "Log In"
                                )}
                            </Button>
                        </form>

                        <Box sx={{ mt: 3, textAlign: "center" }}>
                            <Typography variant="body2" color="text.secondary">
                                Don't have an account?{" "}
                                <Link
                                    component={RouterLink}
                                    to="/register"
                                    sx={{
                                        color: "#6366f1",
                                        fontWeight: 600,
                                        textDecoration: "none",
                                        "&:hover": { textDecoration: "underline" },
                                    }}
                                >
                                    Sign Up
                                </Link>
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Container>
        </Box>
    );
}