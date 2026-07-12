import { useState } from "react";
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
import { login } from "../services/authService";

export default function Login() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const roleParam = searchParams.get("role") || "candidate";

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const roleConfig: Record<string, { title: string, desc: string, bg: string, btnBg: string, hoverBg: string }> = {
        candidate: {
            title: "Candidate Access",
            desc: "Access your matched jobs & track applications",
            bg: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
            btnBg: "#6366f1",
            hoverBg: "#4f46e5"
        },
        recruiter: {
            title: "Recruiter Access",
            desc: "Manage candidate resumes & post openings",
            bg: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
            btnBg: "#14b8a6",
            hoverBg: "#0d9488"
        },
        admin: {
            title: "Administrator Access",
            desc: "Access system dashboards & data directory",
            bg: "linear-gradient(135deg, #334155 0%, #1e293b 100%)",
            btnBg: "#475569",
            hoverBg: "#334155"
        }
    };

    const config = roleConfig[roleParam] || roleConfig.candidate;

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
                                    color: config.btnBg,
                                    letterSpacing: "-0.5px",
                                    mb: 1,
                                    fontSize: "26px"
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
                                    "Log In"
                                )}
                            </Button>
                        </form>

                        {roleParam !== "admin" && (
                            <Box sx={{ mt: 3, textAlign: "center" }}>
                                <Typography variant="body2" color="text.secondary">
                                    Don't have an account?{" "}
                                    <Link
                                        component={RouterLink}
                                        to={`/register?role=${roleParam}`}
                                        sx={{
                                            color: config.btnBg,
                                            fontWeight: 600,
                                            textDecoration: "none",
                                            "&:hover": { textDecoration: "underline" },
                                        }}
                                    >
                                        Sign Up
                                    </Link>
                                </Typography>
                            </Box>
                        )}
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