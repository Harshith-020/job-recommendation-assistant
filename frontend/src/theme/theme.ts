import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#2563EB",
        },
        secondary: {
            main: "#7C3AED",
        },
        background: {
            default: "#F5F7FB",
        },
    },

    typography: {
        fontFamily: "'Poppins', sans-serif",
        h4: {
            fontWeight: 700,
        },
        h5: {
            fontWeight: 600,
        },
        body1: {
            fontSize: 16,
        },
    },

    shape: {
        borderRadius: 12,
    },
});

export default theme;