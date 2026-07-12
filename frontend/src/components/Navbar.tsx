import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

export default function Navbar() {
    const navigate = useNavigate();
    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <AppBar
            position="fixed"
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1,
                backgroundColor: "rgba(255, 255, 255, 0.85)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
                color: "#0f172a",
                boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.03)",
            }}
        >
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography 
                    variant="h6" 
                    noWrap 
                    component="div" 
                    sx={{ 
                        fontWeight: 700, 
                        letterSpacing: "-0.5px",
                        background: "linear-gradient(135deg, #4f46e5 0%, #14b8a6 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                >
                    🎯 Job Fit Assistant
                </Typography>
                
                {user && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 500 }}>
                            Hello, <span style={{ color: "#4f46e5", fontWeight: 600 }}>{user.full_name}</span>
                        </Typography>
                        <Button
                            variant="outlined"
                            color="primary"
                            size="small"
                            onClick={handleLogout}
                            startIcon={<ExitToAppIcon />}
                            sx={{
                                textTransform: "none",
                                borderRadius: "8px",
                                borderColor: "rgba(99, 102, 241, 0.4)",
                                "&:hover": {
                                    borderColor: "#4f46e5",
                                    backgroundColor: "rgba(99, 102, 241, 0.04)"
                                }
                            }}
                        >
                            Log Out
                        </Button>
                    </Box>
                )}
            </Toolbar>
        </AppBar>
    );
}