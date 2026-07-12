import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import DescriptionIcon from "@mui/icons-material/Description";
import WorkIcon from "@mui/icons-material/Work";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PersonIcon from "@mui/icons-material/Person";

const drawerWidth = 240;

export default function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;
    const userRole = user?.role || "candidate";

    const menuItems = [
        { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
        ...((userRole === "candidate" || userRole === "admin") ? [
            { text: "Resume", icon: <DescriptionIcon />, path: "/resume" },
        ] : []),
        { text: "Jobs", icon: <WorkIcon />, path: "/jobs" },
        ...((userRole === "candidate" || userRole === "admin") ? [
            { text: "Recommendations", icon: <AutoAwesomeIcon />, path: "/recommendations" },
        ] : []),
        { text: "Profile", icon: <PersonIcon />, path: "/profile" },
    ];

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                    borderRight: "1px solid rgba(226, 232, 240, 0.8)",
                    boxShadow: "2px 0 10px rgba(0, 0, 0, 0.01)",
                },
            }}
        >
            <Toolbar />
            <List sx={{ px: 1.5, py: 3 }}>
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <ListItem key={item.text} disablePadding sx={{ mb: 0.8 }}>
                            <ListItemButton
                                onClick={() => navigate(item.path)}
                                sx={{
                                    borderRadius: "12px",
                                    py: 1.2,
                                    px: 2,
                                    backgroundColor: isActive ? "rgba(99, 102, 241, 0.08)" : "transparent",
                                    color: isActive ? "#4f46e5" : "rgba(15, 23, 42, 0.7)",
                                    "& .MuiListItemIcon-root": {
                                        color: isActive ? "#4f46e5" : "rgba(71, 85, 105, 0.6)",
                                    },
                                    "&:hover": {
                                        backgroundColor: "rgba(99, 102, 241, 0.04)",
                                        color: "#4f46e5",
                                        "& .MuiListItemIcon-root": {
                                            color: "#4f46e5",
                                        }
                                    },
                                    transition: "all 0.2s ease-in-out",
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                                <ListItemText 
                                    primary={
                                        <Typography sx={{ 
                                            fontWeight: isActive ? 600 : 500,
                                            fontSize: "0.95rem",
                                            color: "inherit",
                                        }}>
                                            {item.text}
                                        </Typography>
                                    } 
                                />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>
        </Drawer>
    );
}