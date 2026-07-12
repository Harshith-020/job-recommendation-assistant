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
import { register } from "../services/authService";

export default function Register() {
    const navigate = useNavigate();
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState("candidate");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        
        if (!fullName || !email || !password || !confirmPassword) {
            setError("All fields are required.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);
        try {
            await register({
                full_name: fullName,
                email,
                password,
                role,
            });
            setSuccess("Registration successful! Redirecting to login...");
            setTimeout(() => {
                navigate("/login");
            }, 2000);
        } catch (err: any) {
            console.error(err);
            setError(
                err.response?.data?.detail || "Registration failed. Email may already be taken."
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
                                Get Started
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Create an account to explore matching jobs
                            </Typography>
                        </Box>

                        {error && (
                            <Alert severity="error" sx={{ mb: 3, borderRadius: "10px" }}>
                                {error}
                            </Alert>
                        )}
                        {success && (
                            <Alert severity="success" sx={{ mb: 3, borderRadius: "10px" }}>
                                {success}
                            </Alert>
                        )}

                        <form onSubmit={handleRegister}>
                            <TextField
                                fullWidth
                                label="Full Name"
                                variant="outlined"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                placeholder="John Doe"
                            />
                            <TextField
                                fullWidth
                                label="Email Address"
                                variant="outlined"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                placeholder="john@example.com"
                            />
                            
                            {/* Role Select Dropdown */}
                            <TextField
                                select
                                fullWidth
                                label="Register As"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                slotProps={{
                                    select: {
                                        native: true,
                                    }
                                }}
                            >
                                <option value="candidate">Candidate (Job Seeker)</option>
                                <option value="recruiter">Recruiter (Employer)</option>
                                <option value="admin">Administrator</option>
                            </TextField>

                            <TextField
                                fullWidth
                                label="Password"
                                variant="outlined"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                sx={{ mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                            />
                            <TextField
                                fullWidth
                                label="Confirm Password"
                                variant="outlined"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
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
                                    "Sign Up"
                                )}
                            </Button>
                        </form>

                        <Box sx={{ mt: 3, textAlign: "center" }}>
                            <Typography variant="body2" color="text.secondary">
                                Already have an account?{" "}
                                <Link
                                    component={RouterLink}
                                    to="/login"
                                    sx={{
                                        color: "#6366f1",
                                        fontWeight: 600,
                                        textDecoration: "none",
                                        "&:hover": { textDecoration: "underline" },
                                    }}
                                >
                                    Log In
                                </Link>
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Container>
        </Box>
    );
}