import { useState, useEffect } from "react";
import {
    Box,
    Toolbar,
    Typography,
    Paper,
    TextField,
    Button,
    Grid,
    Alert,
    CircularProgress,
    Divider
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getProfile, updateProfile } from "../services/userService";

export default function Profile() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchUserProfile = async () => {
        setLoading(true);
        try {
            const data = await getProfile();
            setFullName(data.full_name);
            setEmail(data.email);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!fullName || !email) {
            setError("Name and Email are required.");
            return;
        }

        if (password) {
            if (password !== confirmPassword) {
                setError("Passwords do not match.");
                return;
            }
            if (password.length < 6) {
                setError("Password must be at least 6 characters.");
                return;
            }
        }

        setSubmitting(true);
        try {
            const updateData: any = { full_name: fullName, email };
            if (password) {
                updateData.password = password;
            }
            
            const updatedUser = await updateProfile(updateData);
            setMessage("Profile updated successfully!");
            
            localStorage.setItem("user", JSON.stringify({
                id: updatedUser.id,
                full_name: updatedUser.full_name,
                email: updatedUser.email
            }));
            
            setPassword("");
            setConfirmPassword("");
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.detail || "Failed to update profile.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#F5F7FB" }}>
            <Navbar />
            <Sidebar />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 4,
                    width: { sm: `calc(100% - 240px)` },
                }}
            >
                <Toolbar />

                <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: "#1e3c72", mb: 1 }}>
                        Account Profile
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Manage your account settings, personal details, and change your password.
                    </Typography>
                </Box>

                {error && <Alert severity="error" sx={{ mb: 3, borderRadius: "8px" }}>{error}</Alert>}
                {message && <Alert severity="success" sx={{ mb: 3, borderRadius: "8px" }}>{message}</Alert>}

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <Paper sx={{ p: 4, borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.04)" }}>
                        <form onSubmit={handleSubmit}>
                            <Grid container spacing={3}>
                                <Grid size={12} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <PersonIcon sx={{ color: "#1e3c72" }} />
                                    <Typography variant="h6" color="#1e3c72" sx={{ fontWeight: 600 }}>
                                        Personal Information
                                    </Typography>
                                </Grid>
                                
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Full Name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        required
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Email Address"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </Grid>

                                <Grid size={12}>
                                    <Divider sx={{ my: 2 }} />
                                    <Typography variant="h6" color="#1e3c72" sx={{ fontWeight: 600, mb: 2 }}>
                                        Change Password
                                    </Typography>
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="New Password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Leave blank to keep current"
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Confirm New Password"
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Leave blank to keep current"
                                    />
                                </Grid>

                                <Grid size={12}>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        disabled={submitting}
                                        sx={{ textTransform: "none", backgroundColor: "#1e3c72", px: 4, py: 1 }}
                                    >
                                        {submitting ? <CircularProgress size={24} color="inherit" /> : "Save Changes"}
                                    </Button>
                                </Grid>
                            </Grid>
                        </form>
                    </Paper>
                )}
            </Box>
        </Box>
    );
}
