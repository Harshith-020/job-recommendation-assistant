import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#6366f1", // Modern Indigo
            light: "#818cf8",
            dark: "#4f46e5",
        },
        secondary: {
            main: "#14b8a6", // Modern Teal
            light: "#2dd4bf",
            dark: "#0d9488",
        },
        background: {
            default: "#f8fafc", // Slate 50 background
            paper: "#ffffff",
        },
        text: {
            primary: "#0f172a", // Slate 900
            secondary: "#475569", // Slate 600
        },
    },
    typography: {
        fontFamily: "'Poppins', sans-serif",
        h4: {
            fontWeight: 700,
            letterSpacing: "-0.5px",
        },
        h5: {
            fontWeight: 600,
            letterSpacing: "-0.3px",
        },
        h6: {
            fontWeight: 600,
        },
        subtitle1: {
            fontWeight: 500,
        },
        body1: {
            fontSize: "0.975rem",
            lineHeight: 1.6,
        },
        button: {
            fontWeight: 600,
            textTransform: "none",
        },
    },
    shape: {
        borderRadius: 16, // Softer premium rounded corners
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: "12px",
                    padding: "8px 20px",
                    boxShadow: "none",
                    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                        transform: "translateY(-1px)",
                        boxShadow: "0 4px 12px rgba(99, 102, 241, 0.15)",
                    },
                    "&:active": {
                        transform: "translateY(0)",
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: "16px",
                    border: "1px solid rgba(226, 232, 240, 0.8)", // Thin slate border
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.02)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.06)",
                        borderColor: "rgba(99, 102, 241, 0.2)",
                    },
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: "rgba(255, 255, 255, 0.85)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
                    color: "#0f172a",
                    boxShadow: "none",
                },
            },
        },
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    backgroundColor: "#ffffff",
                    borderRight: "1px solid rgba(226, 232, 240, 0.8)",
                },
            },
        },
    },
});

export default theme;