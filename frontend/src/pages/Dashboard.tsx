import { Box, Toolbar, Typography } from "@mui/material";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
    return (
        <Box sx={{ display: "flex" }}>
            <Navbar />

            <Sidebar />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                }}
            >
                <Toolbar />

                <Typography variant="h4">
                    Dashboard
                </Typography>

                <Typography>
                    Welcome to Job Recommendation Assistant
                </Typography>
            </Box>
        </Box>
    );
}