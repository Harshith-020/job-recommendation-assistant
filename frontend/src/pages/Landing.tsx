import { Box, Container, Typography, Grid, Card, CardContent, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

export default function Landing() {
    const navigate = useNavigate();

    return (
        <Box 
            sx={{ 
                minHeight: "100vh", 
                backgroundColor: "#f8fafc", 
                display: "flex", 
                flexDirection: "column",
                position: "relative",
                overflow: "hidden"
            }}
        >
            {/* Soft decorative background glows */}
            <Box sx={{ position: "absolute", top: "-10%", left: "-10%", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(99, 102, 241, 0.05)", filter: "blur(60px)", zIndex: 1 }} />
            <Box sx={{ position: "absolute", bottom: "-10%", right: "-10%", width: "450px", height: "450px", borderRadius: "50%", background: "rgba(20, 184, 166, 0.05)", filter: "blur(70px)", zIndex: 1 }} />

            {/* Custom Header Bar */}
            <Box 
                sx={{ 
                    py: 2.5, 
                    px: 4, 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
                    backdropFilter: "blur(12px)",
                    backgroundColor: "rgba(255, 255, 255, 0.85)",
                    position: "relative",
                    zIndex: 10
                }}
            >
                <Typography 
                    variant="h6" 
                    sx={{ 
                        fontWeight: 800, 
                        background: "linear-gradient(135deg, #6366f1 0%, #14b8a6 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        cursor: "pointer"
                    }}
                    onClick={() => navigate("/")}
                >
                    🎯 Job Fit Assistant
                </Typography>
                <Button 
                    variant="outlined" 
                    onClick={() => navigate("/login?role=admin")}
                    startIcon={<AdminPanelSettingsIcon />}
                    sx={{
                        textTransform: "none",
                        borderRadius: "10px",
                        borderColor: "rgba(99, 102, 241, 0.3)",
                        color: "#475569",
                        fontWeight: 600,
                        "&:hover": {
                            borderColor: "#6366f1",
                            backgroundColor: "rgba(99, 102, 241, 0.04)"
                        }
                    }}
                >
                    Admin Portal
                </Button>
            </Box>

            {/* Hero Main Content */}
            <Container maxWidth="lg" sx={{ flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "center", py: 8, position: "relative", zIndex: 5 }}>
                <Box sx={{ textAlign: "center", mb: 8 }}>
                    <Typography 
                        variant="h3" 
                        sx={{ 
                            fontWeight: 850, 
                            color: "#0f172a", 
                            mb: 2, 
                            letterSpacing: "-1.5px",
                            lineHeight: 1.15
                        }}
                    >
                        Matching Resumes with <br />
                        <span style={{ background: "linear-gradient(135deg, #6366f1 0%, #14b8a6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                            Perfect Job Matches
                        </span>
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: "600px", mx: "auto", fontWeight: 500 }}>
                        Choose your portal below to start searching for openings, matching your resume, or managing candidate applications.
                    </Typography>
                </Box>

                {/* HackerRank-style split options */}
                <Grid container spacing={4} sx={{ justifyContent: "center" }}>
                    {/* For Job Seekers */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Card 
                            sx={{ 
                                height: "100%", 
                                p: 2, 
                                display: "flex", 
                                flexDirection: "column", 
                                justifyContent: "space-between",
                                border: "1px solid rgba(226, 232, 240, 0.8)",
                                "&:hover": {
                                    borderColor: "rgba(99, 102, 241, 0.4)",
                                }
                            }}
                        >
                            <CardContent sx={{ pb: 0 }}>
                                <Box sx={{ p: 2, display: "inline-flex", borderRadius: "16px", backgroundColor: "rgba(99, 102, 241, 0.08)", color: "#6366f1", mb: 3 }}>
                                    <PersonIcon sx={{ fontSize: 36 }} />
                                </Box>
                                <Typography variant="h5" sx={{ fontWeight: 800, color: "#0f172a", mb: 1.5 }}>
                                    For Candidates
                                </Typography>
                                <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
                                    Upload your professional resume, inspect real-time NLP match scores against pre-seeded jobs, and submit applications directly.
                                </Typography>
                            </CardContent>
                            <Box sx={{ p: 2, display: "flex", gap: 2 }}>
                                <Button 
                                    fullWidth 
                                    variant="contained" 
                                    onClick={() => navigate("/login?role=candidate")}
                                    sx={{ py: 1.5, borderRadius: "10px", fontWeight: 700 }}
                                >
                                    Login
                                </Button>
                                <Button 
                                    fullWidth 
                                    variant="outlined" 
                                    onClick={() => navigate("/register?role=candidate")}
                                    sx={{ py: 1.5, borderRadius: "10px", fontWeight: 700, borderColor: "rgba(99, 102, 241, 0.4)" }}
                                >
                                    Sign Up
                                </Button>
                            </Box>
                        </Card>
                    </Grid>

                    {/* For Recruiters */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Card 
                            sx={{ 
                                height: "100%", 
                                p: 2, 
                                display: "flex", 
                                flexDirection: "column", 
                                justifyContent: "space-between",
                                border: "1px solid rgba(226, 232, 240, 0.8)",
                                "&:hover": {
                                    borderColor: "rgba(20, 184, 166, 0.4)",
                                }
                            }}
                        >
                            <CardContent sx={{ pb: 0 }}>
                                <Box sx={{ p: 2, display: "inline-flex", borderRadius: "16px", backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6", mb: 3 }}>
                                    <BusinessCenterIcon sx={{ fontSize: 36 }} />
                                </Box>
                                <Typography variant="h5" sx={{ fontWeight: 800, color: "#0f172a", mb: 1.5 }}>
                                    For Recruiters
                                </Typography>
                                <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
                                    Post tech job requirements, analyze incoming candidate applications, and inspect candidate resume profiles and parsed skills.
                                </Typography>
                            </CardContent>
                            <Box sx={{ p: 2, display: "flex", gap: 2 }}>
                                <Button 
                                    fullWidth 
                                    variant="contained" 
                                    onClick={() => navigate("/login?role=recruiter")}
                                    sx={{ py: 1.5, borderRadius: "10px", fontWeight: 700, backgroundColor: "#14b8a6", "&:hover": { backgroundColor: "#0d9488" } }}
                                >
                                    Login
                                </Button>
                                <Button 
                                    fullWidth 
                                    variant="outlined" 
                                    onClick={() => navigate("/register?role=recruiter")}
                                    sx={{ py: 1.5, borderRadius: "10px", fontWeight: 700, color: "#14b8a6", borderColor: "rgba(20, 184, 166, 0.4)", "&:hover": { borderColor: "#14b8a6", backgroundColor: "rgba(20, 184, 166, 0.04)" } }}
                                >
                                    Sign Up
                                </Button>
                            </Box>
                        </Card>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
