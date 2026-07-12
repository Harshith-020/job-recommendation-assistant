import { useState, useEffect } from "react";
import { useNavigate, Link as RouterLink, useSearchParams } from "react-router-dom";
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
    const [searchParams] = useSearchParams();
    const roleParam = searchParams.get("role") || "candidate";

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState("candidate");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (roleParam === "candidate" || roleParam === "recruiter" || roleParam === "admin") {
            setRole(roleParam);
        }
    }, [roleParam]);

    const roleConfig: Record<string, { title: string, desc: string, bg: string, btnBg: string, hoverBg: string }> = {
        candidate: {
            title: "Candidate Registration",
            desc: "Create an account to match your resume & find jobs",
            bg: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
            btnBg: "#6366f1",
            hoverBg: "#4f46e5"
        },
        recruiter: {
            title: "Recruiter Registration",
            desc: "Create an account to post job openings & search talent",
            bg: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
            btnBg: "#14b8a6",
            hoverBg: "#0d9488"
        },
        admin: {
            title: "Admin Registration",
            desc: "Create an administrator account",
            bg: "linear-gradient(135deg, #334155 0%, #1e293b 100%)",
            btnBg: "#475569",
            hoverBg: "#334155"
        }
    };

    const config = roleConfig[role] || roleConfig.candidate;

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
                navigate(`/login?role=${role}`);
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
                background: config.bg,
                py: 4,
                transition: "all 0.5s ease-in-out"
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
                                    color: config.btnBg,
                                    letterSpacing: "-0.5px",
                                    mb: 1,
                                    fontSize: "24px"
                                }}
                            >
                                {config.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {config.desc}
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
                                    backgroundColor: config.btnBg,
                                    boxShadow: "0 4px 15px rgba(99, 102, 241, 0.2)",
                                    "&:hover": {
                                        backgroundColor: config.hoverBg,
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
                                    to={`/login?role=${role}`}
                                    sx={{
                                        color: config.btnBg,
                                        fontWeight: 600,
                                        textDecoration: "none",
                                        "&:hover": { textDecoration: "underline" },
                                    }}
                                >
                                    Log In
                                </Link>
                            </Typography>
                        </Box>
                        <Box sx={{ mt: 2, textAlign: "center" }}>
                            <Link
                                component={RouterLink}
                                to="/"
                                sx={{
                                    color: "#64748b",
                                    fontSize: "13px",
                                    textDecoration: "none",
                                    "&:hover": { textDecoration: "underline" }
                                }}
                            >
                                ← Back to Portals
                            </Link>
                        </Box>
                    </CardContent>
                </Card>
            </Container>
        </Box>
    );
}