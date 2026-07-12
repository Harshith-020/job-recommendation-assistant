import { useEffect, useState } from "react";
import { Box, Toolbar, Typography, Grid, Card, CardContent, Button, Divider, Paper, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import WorkIcon from "@mui/icons-material/Work";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getMyResume } from "../services/resumeService";
import { getJobs } from "../services/jobService";
import { getRecommendations } from "../services/recommendationService";
import { getApplications } from "../services/applicationService";

export default function Dashboard() {
    const navigate = useNavigate();
    const [resumeUploaded, setResumeUploaded] = useState(false);
    const [resumeName, setResumeName] = useState("");
    const [jobsCount, setJobsCount] = useState(0);
    const [topMatch, setTopMatch] = useState(0);
    const [userName, setUserName] = useState("");
    const [userRole, setUserRole] = useState("candidate");
    
    const [appsCount, setAppsCount] = useState(0);
    const [recentApps, setRecentApps] = useState<any[]>([]);

    const loadData = async () => {
        try {
            const userStr = localStorage.getItem("user");
            if (userStr) {
                const user = JSON.parse(userStr);
                setUserName(user.full_name);
                setUserRole(user.role || "candidate");
            }

            if (userRole === "candidate" || userRole === "admin") {
                try {
                    const res = await getMyResume();
                    if (res) {
                        setResumeUploaded(true);
                        setResumeName(res.filename);
                    }
                } catch (e) {
                    setResumeUploaded(false);
                }

                try {
                    const recs = await getRecommendations();
                    if (recs && recs.length > 0) {
                        setTopMatch(Math.round(recs[0].score * 100));
                    }
                } catch (e) {
                    setTopMatch(0);
                }
            }

            const jobs = await getJobs();
            setJobsCount(jobs.length);

            try {
                const apps = await getApplications();
                setAppsCount(apps.length);
                setRecentApps(apps.slice(-3).reverse());
            } catch (e) {
                setAppsCount(0);
                setRecentApps([]);
            }
        } catch (error) {
            console.error("Error loading dashboard data:", error);
        }
    };

    useEffect(() => {
        loadData();
    }, [userRole]);

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f8fafc" }}>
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

                {/* Creative Hero Banner */}
                <Paper
                    sx={{
                        p: 4,
                        mb: 4,
                        borderRadius: "24px",
                        background: "linear-gradient(135deg, #6366f1 0%, #14b8a6 100%)",
                        color: "#ffffff",
                        boxShadow: "0 10px 30px rgba(99, 102, 241, 0.2)",
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    <Box sx={{ position: "relative", zIndex: 2, maxWidth: "600px" }}>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, letterSpacing: "-0.5px" }}>
                            Welcome back, {userName || "Developer"}!
                        </Typography>
                        <Typography variant="body1" sx={{ opacity: 0.9, mb: 3, fontWeight: 500 }}>
                            {userRole === "recruiter" 
                                ? "Manage your job vacancies, inspect candidate applications, and locate top talent."
                                : "Ready to discover your next career step? Upload your resume, and let our semantic matching engine find jobs tailored to your skills."}
                        </Typography>
                        {userRole === "candidate" && !resumeUploaded && (
                            <Button
                                variant="contained"
                                color="secondary"
                                onClick={() => navigate("/resume")}
                                startIcon={<CloudUploadIcon />}
                                sx={{
                                    backgroundColor: "#ffffff",
                                    color: "#6366f1",
                                    fontWeight: 600,
                                    borderRadius: "10px",
                                    "&:hover": {
                                        backgroundColor: "#f1f5f9",
                                    }
                                }}
                            >
                                Upload Resume
                            </Button>
                        )}
                        {userRole === "recruiter" && (
                            <Button
                                variant="contained"
                                color="secondary"
                                onClick={() => navigate("/jobs")}
                                startIcon={<WorkIcon />}
                                sx={{
                                    backgroundColor: "#ffffff",
                                    color: "#6366f1",
                                    fontWeight: 600,
                                    borderRadius: "10px",
                                    "&:hover": {
                                        backgroundColor: "#f1f5f9",
                                    }
                                }}
                            >
                                Post a Job
                            </Button>
                        )}
                    </Box>
                    {/* Glowing decorative circles */}
                    <Box
                        sx={{
                            position: "absolute",
                            top: "-20%",
                            right: "-10%",
                            width: "300px",
                            height: "300px",
                            borderRadius: "50%",
                            background: "rgba(255, 255, 255, 0.08)",
                            filter: "blur(40px)",
                            zIndex: 1,
                        }}
                    />
                </Paper>

                {/* Dashboard Stats */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    {(userRole === "candidate" || userRole === "admin") && (
                        <Grid size={{ xs: 12, md: 3 }}>
                            <Card>
                                <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                    <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(99, 102, 241, 0.08)", color: "#6366f1" }}>
                                        <CloudUploadIcon fontSize="medium" />
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                            Resume Status
                                        </Typography>
                                        <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>
                                            {resumeUploaded ? "Active" : "None"}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", maxWidth: 120 }}>
                                            {resumeUploaded ? resumeName : "Upload PDF"}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    )}

                    <Grid size={{ xs: 12, md: (userRole === "candidate" || userRole === "admin") ? 3 : 6 }}>
                        <Card>
                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" }}>
                                    <WorkIcon fontSize="medium" />
                                </Box>
                                <Box>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        Total Jobs
                                    </Typography>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>
                                        {jobsCount} Active
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Openings available
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid size={{ xs: 12, md: (userRole === "candidate" || userRole === "admin") ? 3 : 6 }}>
                        <Card>
                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(99, 102, 241, 0.08)", color: "#6366f1" }}>
                                    <AssignmentTurnedInIcon fontSize="medium" />
                                </Box>
                                <Box>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        {userRole === "candidate" ? "Applied Jobs" : "Applications Received"}
                                    </Typography>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>
                                        {appsCount} Applications
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {userRole === "candidate" ? "Jobs applied by you" : "Job application list"}
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    {(userRole === "candidate" || userRole === "admin") && (
                        <Grid size={{ xs: 12, md: 3 }}>
                            <Card>
                                <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                    <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(168, 85, 247, 0.08)", color: "#a855f7" }}>
                                        <AutoAwesomeIcon fontSize="medium" />
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                            Top Match
                                        </Typography>
                                        <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>
                                            {resumeUploaded ? `${topMatch}%` : "N/A"}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            Semantic similarity
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    )}
                </Grid>

                {/* Applications list */}
                <Paper sx={{ p: 4, borderRadius: "20px", mb: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                        {userRole === "candidate" ? "My Applications" : "Recent Applications Received"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {userRole === "candidate" 
                            ? "Track your submitted applications and hiring status."
                            : "See candidates who applied to your pre-seeded jobs."}
                    </Typography>
                    <Divider sx={{ mb: 3 }} />

                    {recentApps.length === 0 ? (
                        <Typography variant="body2" color="text.secondary">
                            No applications submitted yet.
                        </Typography>
                    ) : (
                        recentApps.map((app) => (
                            <Box 
                                key={app.id} 
                                sx={{ 
                                    p: 2.5, 
                                    border: "1px solid rgba(226, 232, 240, 0.8)", 
                                    borderRadius: "16px", 
                                    mb: 2, 
                                    display: "flex", 
                                    justifyContent: "space-between", 
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                    gap: 2
                                }}
                            >
                                <Box>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0f172a" }}>
                                        {app.job.title}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                                        {app.job.company} • Applied on {new Date(app.applied_at).toLocaleDateString()}
                                    </Typography>
                                </Box>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                                    {userRole !== "candidate" && (
                                        <Box>
                                            <Typography variant="body2" sx={{ fontWeight: 700, color: "#6366f1" }}>
                                                {app.user.full_name}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                                                {app.user.email}
                                            </Typography>
                                        </Box>
                                    )}
                                    <Chip label={app.status} color="success" size="small" sx={{ borderRadius: "6px", fontWeight: 600, backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" }} />
                                </Box>
                            </Box>
                        ))
                    )}
                </Paper>

                {/* Stepper Checklist */}
                {userRole === "candidate" && (
                    <Paper sx={{ p: 4, borderRadius: "20px" }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                            How to get recommendations
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            Follow these simple steps to get matched with pre-seeded jobs.
                        </Typography>
                        <Divider sx={{ mb: 4 }} />

                        <Grid container spacing={3}>
                            <Grid size={{ xs: 12, md: 4 }}>
                                <Box sx={{ p: 3, border: "1px solid rgba(226, 232, 240, 0.8)", borderRadius: "16px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "#6366f1" }} gutterBottom>
                                            Step 1: Upload Resume
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Upload your professional PDF. The parser scans the text and automatically registers keywords and key skills.
                                        </Typography>
                                    </Box>
                                    <Button variant="contained" color="primary" onClick={() => navigate("/resume")} sx={{ textTransform: "none", alignSelf: "flex-start" }}>
                                        Go to Upload
                                    </Button>
                                </Box>
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <Box sx={{ p: 3, border: "1px solid rgba(226, 232, 240, 0.8)", borderRadius: "16px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "#14b8a6" }} gutterBottom>
                                            Step 2: Add Custom Jobs
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Explore seeded openings. Add specific job posts from target companies to test matches locally.
                                        </Typography>
                                    </Box>
                                    <Button variant="contained" color="secondary" onClick={() => navigate("/jobs")} sx={{ textTransform: "none", alignSelf: "flex-start", backgroundColor: "#14b8a6", "&:hover": { backgroundColor: "#0d9488" } }}>
                                        Browse Jobs
                                    </Button>
                                </Box>
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <Box sx={{ p: 3, border: "1px solid rgba(226, 232, 240, 0.8)", borderRadius: "16px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "#a855f7" }} gutterBottom>
                                            Step 3: Analyze Similarity
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                            Navigate to matches page. See match ratings sorted and visually check matched vs missing skills.
                                        </Typography>
                                    </Box>
                                    <Button variant="contained" disabled={!resumeUploaded} onClick={() => navigate("/recommendations")} sx={{ textTransform: "none", alignSelf: "flex-start", backgroundColor: "#a855f7", "&:hover": { backgroundColor: "#9333ea" } }}>
                                        View Match List
                                    </Button>
                                </Box>
                            </Grid>
                        </Grid>
                    </Paper>
                )}
            </Box>
        </Box>
    );
}