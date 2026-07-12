import { useEffect, useState } from "react";
import { 
    Box, 
    Toolbar, 
    Typography, 
    Grid, 
    Card, 
    CardContent, 
    Button, 
    Divider, 
    Paper, 
    Chip, 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tabs,
    Tab,
    Alert,
    CircularProgress
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import WorkIcon from "@mui/icons-material/Work";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import PersonIcon from "@mui/icons-material/Person";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import ArticleIcon from "@mui/icons-material/Article";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getMyResume, getCandidateResume } from "../services/resumeService";
import { getJobs } from "../services/jobService";
import { getRecommendations } from "../services/recommendationService";
import { getApplications } from "../services/applicationService";
import { listUsers, getSystemStats } from "../services/userService";

export default function Dashboard() {
    
    // User Session
    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;
    const userRole = user?.role || "candidate";
    const userName = user?.full_name || "User";

    // General States
    const [loading, setLoading] = useState(true);
    const [jobsCount, setJobsCount] = useState(0);
    const [jobsList, setJobsList] = useState<any[]>([]);
    const [appsCount, setAppsCount] = useState(0);
    const [recentApps, setRecentApps] = useState<any[]>([]);

    // Candidate Specific States
    const [resumeUploaded, setResumeUploaded] = useState(false);
    const [resumeName, setResumeName] = useState("");
    const [topMatch, setTopMatch] = useState(0);

    // Recruiter Specific States
    const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
    const [candidateResume, setCandidateResume] = useState<any>(null);
    const [resumeLoading, setResumeLoading] = useState(false);
    const [resumeError, setResumeError] = useState("");

    // Admin Specific States
    const [adminStats, setAdminStats] = useState<any>(null);
    const [usersList, setUsersList] = useState<any[]>([]);
    const [adminTab, setAdminTab] = useState(0);

    const loadDashboardData = async () => {
        setLoading(true);
        try {
            // 1. Fetch Job counts & Job listings
            const jobs = await getJobs();
            setJobsCount(jobs.length);
            setJobsList(jobs);

            // 2. Fetch Applications
            try {
                const apps = await getApplications();
                setAppsCount(apps.length);
                setRecentApps(apps);
            } catch (e) {
                console.error("Failed to load applications:", e);
            }

            // 3. Candidate Flow
            if (userRole === "candidate") {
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

            // 4. Admin Flow
            if (userRole === "admin") {
                try {
                    const stats = await getSystemStats();
                    setAdminStats(stats);
                    const users = await listUsers();
                    setUsersList(users);
                } catch (e) {
                    console.error("Failed to load admin resources:", e);
                }
            }

        } catch (error) {
            console.error("Dashboard data load error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboardData();
    }, [userRole]);

    // View parsed candidate resume modal (Recruiter / Admin option)
    const handleViewResume = async (candidate: any) => {
        setSelectedCandidate(candidate);
        setResumeLoading(true);
        setCandidateResume(null);
        setResumeError("");
        try {
            const resumeData = await getCandidateResume(candidate.id);
            setCandidateResume(resumeData);
        } catch (err: any) {
            setResumeError(err.response?.data?.detail || "Candidate has not uploaded a resume yet.");
        } finally {
            setResumeLoading(false);
        }
    };

    const handleCloseResumeModal = () => {
        setSelectedCandidate(null);
        setCandidateResume(null);
    };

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

                {/* Main Hero Header */}
                <Paper
                    sx={{
                        p: 4,
                        mb: 4,
                        borderRadius: "24px",
                        background: userRole === "admin" 
                            ? "linear-gradient(135deg, #334155 0%, #1e293b 100%)" 
                            : userRole === "recruiter"
                                ? "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)"
                                : "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
                        color: "#ffffff",
                        boxShadow: "0 10px 30px rgba(99, 102, 241, 0.15)",
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    <Box sx={{ position: "relative", zIndex: 2 }}>
                        <Typography variant="h4" sx={{ fontWeight: 850, mb: 1, letterSpacing: "-0.5px" }}>
                            {userRole === "admin" ? "System Control Panel" : `Welcome back, ${userName}!`}
                        </Typography>
                        <Typography variant="body1" sx={{ opacity: 0.9, maxWeight: 500 }}>
                            {userRole === "admin" 
                                ? "Auditing site operations, monitoring registered users, listed jobs, and active applications."
                                : userRole === "recruiter"
                                    ? "Sourcing talent, managing active openings, and checking candidate applications."
                                    : "Upload your resume, find matching job positions, and apply instantly."}
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            position: "absolute",
                            top: "-20%",
                            right: "-10%",
                            width: "300px",
                            height: "300px",
                            borderRadius: "50%",
                            background: "rgba(255, 255, 255, 0.07)",
                            filter: "blur(40px)",
                            zIndex: 1,
                        }}
                    />
                </Paper>

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <>
                        {/* ================= CANDIDATE DASHBOARD ================= */}
                        {userRole === "candidate" && (
                            <>
                                <Grid container spacing={3} sx={{ mb: 4 }}>
                                    <Grid size={{ xs: 12, md: 3 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(99, 102, 241, 0.08)", color: "#6366f1" }}>
                                                    <CloudUploadIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Resume Status</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{resumeUploaded ? "Active" : "None"}</Typography>
                                                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", maxWidth: 120 }}>
                                                        {resumeUploaded ? resumeName : "Upload PDF"}
                                                    </Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 3 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" }}>
                                                    <WorkIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Total Jobs</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{jobsCount} Openings</Typography>
                                                    <Typography variant="caption" color="text.secondary">Ready to apply</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 3 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(168, 85, 247, 0.08)", color: "#a855f7" }}>
                                                    <AssignmentTurnedInIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Applied Jobs</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{appsCount} Submitted</Typography>
                                                    <Typography variant="caption" color="text.secondary">View status below</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 3 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(168, 85, 247, 0.08)", color: "#a855f7" }}>
                                                    <AutoAwesomeIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Top Match</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{resumeUploaded ? `${topMatch}%` : "N/A"}</Typography>
                                                    <Typography variant="caption" color="text.secondary">NLP Skill Similarity</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                </Grid>

                                {/* Candidate Applications List */}
                                <Paper sx={{ p: 4, borderRadius: "20px", mb: 4, border: "1px solid rgba(226, 232, 240, 0.8)" }}>
                                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, color: "#0f172a" }}>My Applications</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Track your active job applications and hiring status.</Typography>
                                    <Divider sx={{ mb: 3 }} />

                                    {recentApps.length === 0 ? (
                                        <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>You haven't submitted any job applications yet.</Typography>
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
                                                    alignItems: "center"
                                                }}
                                            >
                                                <Box>
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0f172a" }}>{app.job.title}</Typography>
                                                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                                                        {app.job.company} • Applied on {new Date(app.applied_at).toLocaleDateString()}
                                                    </Typography>
                                                </Box>
                                                <Chip label={app.status} color="success" size="small" sx={{ borderRadius: "6px", fontWeight: 600, backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" }} />
                                            </Box>
                                        ))
                                    )}
                                </Paper>
                            </>
                        )}

                        {/* ================= RECRUITER DASHBOARD ================= */}
                        {userRole === "recruiter" && (
                            <>
                                <Grid container spacing={3} sx={{ mb: 4 }}>
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" }}>
                                                    <WorkIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Active Opportunities</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{jobsCount} Listings</Typography>
                                                    <Typography variant="caption" color="text.secondary">Total openings posted</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(99, 102, 241, 0.08)", color: "#6366f1" }}>
                                                    <AssignmentTurnedInIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Applications Received</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{appsCount} Applications</Typography>
                                                    <Typography variant="caption" color="text.secondary">Candidate files to review</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                </Grid>

                                {/* Recruiter Applications Inspector */}
                                <Paper sx={{ p: 4, borderRadius: "20px", border: "1px solid rgba(226, 232, 240, 0.8)" }}>
                                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, color: "#0f172a" }}>Received Applications</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Inspect candidates who applied and view their resume details.</Typography>
                                    <Divider sx={{ mb: 3 }} />

                                    {recentApps.length === 0 ? (
                                        <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>No applications received yet.</Typography>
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
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0f172a" }}>{app.job.title}</Typography>
                                                    <Typography variant="body2" color="primary" sx={{ fontWeight: 600, mt: 0.3 }}>
                                                        Candidate: {app.user.full_name} ({app.user.email})
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                                                        Applied on {new Date(app.applied_at).toLocaleDateString()}
                                                    </Typography>
                                                </Box>
                                                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                                    <Button 
                                                        variant="outlined" 
                                                        size="small" 
                                                        onClick={() => handleViewResume(app.user)}
                                                        sx={{ textTransform: "none", borderRadius: "8px", fontWeight: 600 }}
                                                    >
                                                        Inspect Resume
                                                    </Button>
                                                    <Chip label={app.status} color="success" size="small" sx={{ borderRadius: "6px", fontWeight: 600, backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" }} />
                                                </Box>
                                            </Box>
                                        ))
                                    )}
                                </Paper>
                            </>
                        )}

                        {/* ================= ADMINISTRATOR DASHBOARD ================= */}
                        {userRole === "admin" && adminStats && (
                            <>
                                {/* Admin Stats Cards */}
                                <Grid container spacing={3} sx={{ mb: 4 }}>
                                    <Grid size={{ xs: 12, sm: 3 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(99, 102, 241, 0.08)", color: "#6366f1" }}>
                                                    <PersonIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Total Candidates</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{adminStats.candidates}</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 3 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" }}>
                                                    <SupervisorAccountIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Total Recruiters</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{adminStats.recruiters}</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 3 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(168, 85, 247, 0.08)", color: "#a855f7" }}>
                                                    <WorkIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Jobs Posted</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{adminStats.jobs}</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 3 }}>
                                        <Card>
                                            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, p: 3 }}>
                                                <Box sx={{ p: 1.8, borderRadius: "12px", backgroundColor: "rgba(168, 85, 247, 0.08)", color: "#a855f7" }}>
                                                    <AssignmentTurnedInIcon fontSize="medium" />
                                                </Box>
                                                <Box>
                                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Total Applications</Typography>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, mt: 0.2 }}>{adminStats.applications}</Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                </Grid>

                                {/* Tabs for Admin Data Auditing */}
                                <Paper sx={{ borderRadius: "20px", border: "1px solid rgba(226, 232, 240, 0.8)", overflow: "hidden" }}>
                                    <Box sx={{ borderBottom: 1, borderColor: "divider", backgroundColor: "#f8fafc" }}>
                                        <Tabs value={adminTab} onChange={(_, val) => setAdminTab(val)} sx={{ px: 2 }}>
                                            <Tab label="Registered Users" sx={{ textTransform: "none", fontWeight: 700 }} />
                                            <Tab label="System Jobs" sx={{ textTransform: "none", fontWeight: 700 }} />
                                            <Tab label="Applications Audit" sx={{ textTransform: "none", fontWeight: 700 }} />
                                        </Tabs>
                                    </Box>

                                    <Box sx={{ p: 3 }}>
                                        {/* Tab 0: Users */}
                                        {adminTab === 0 && (
                                            <TableContainer>
                                                <Table>
                                                    <TableHead>
                                                        <TableRow>
                                                            <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Full Name</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                                                        </TableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                        {usersList.map((usr) => (
                                                            <TableRow key={usr.id}>
                                                                <TableCell>{usr.id}</TableCell>
                                                                <TableCell sx={{ fontWeight: 600 }}>{usr.full_name}</TableCell>
                                                                <TableCell>{usr.email}</TableCell>
                                                                <TableCell>
                                                                    <Chip 
                                                                        label={usr.role} 
                                                                        size="small" 
                                                                        color={usr.role === "admin" ? "secondary" : usr.role === "recruiter" ? "info" : "primary"}
                                                                        sx={{ borderRadius: "6px", fontWeight: 600 }}
                                                                    />
                                                                </TableCell>
                                                                <TableCell>
                                                                    {usr.role === "candidate" && (
                                                                        <Button 
                                                                            variant="text" 
                                                                            size="small" 
                                                                            onClick={() => handleViewResume(usr)}
                                                                            sx={{ textTransform: "none" }}
                                                                        >
                                                                            View Resume
                                                                        </Button>
                                                                    )}
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </TableContainer>
                                        )}

                                        {/* Tab 1: Jobs */}
                                        {adminTab === 1 && (
                                            <TableContainer>
                                                <Table>
                                                    <TableHead>
                                                        <TableRow>
                                                            <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Job Title</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Company</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Location</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Salary</TableCell>
                                                        </TableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                        {jobsList.map((job) => (
                                                            <TableRow key={job.id}>
                                                                <TableCell>{job.id}</TableCell>
                                                                <TableCell sx={{ fontWeight: 600 }}>{job.title}</TableCell>
                                                                <TableCell>{job.company}</TableCell>
                                                                <TableCell>{job.location || "N/A"}</TableCell>
                                                                <TableCell>{job.salary || "N/A"}</TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </TableContainer>
                                        )}

                                        {/* Tab 2: Applications */}
                                        {adminTab === 2 && (
                                            <TableContainer>
                                                <Table>
                                                    <TableHead>
                                                        <TableRow>
                                                            <TableCell sx={{ fontWeight: 700 }}>App ID</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Job Title</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Company</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Candidate Name</TableCell>
                                                            <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                                        </TableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                        {recentApps.map((app) => (
                                                            <TableRow key={app.id}>
                                                                <TableCell>{app.id}</TableCell>
                                                                <TableCell sx={{ fontWeight: 600 }}>{app.job.title}</TableCell>
                                                                <TableCell>{app.job.company}</TableCell>
                                                                <TableCell>{app.user.full_name}</TableCell>
                                                                <TableCell>
                                                                    <Chip label={app.status} size="small" color="success" sx={{ borderRadius: "6px", fontWeight: 600 }} />
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </TableContainer>
                                        )}
                                    </Box>
                                </Paper>
                            </>
                        )}
                    </>
                )}

                {/* Inspect Resume Modal Dialog */}
                <Dialog open={!!selectedCandidate} onClose={handleCloseResumeModal} maxWidth="sm" fullWidth>
                    <DialogTitle sx={{ fontWeight: 800, color: "#0f172a", pt: 3 }}>
                        Resume Analysis: {selectedCandidate?.full_name}
                    </DialogTitle>
                    <DialogContent sx={{ px: 3, pb: 3 }}>
                        {resumeLoading ? (
                            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                                <CircularProgress size={36} />
                            </Box>
                        ) : resumeError ? (
                            <Alert severity="warning" sx={{ borderRadius: "10px" }}>{resumeError}</Alert>
                        ) : candidateResume ? (
                            <Box sx={{ mt: 1 }}>
                                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                    File Name:
                                </Typography>
                                <Chip icon={<ArticleIcon />} label={candidateResume.filename} variant="outlined" sx={{ borderRadius: "8px", mb: 3 }} />

                                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#0f172a", mb: 1.5 }}>
                                    Extracted Key Skills:
                                </Typography>
                                {candidateResume.skills ? (
                                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 3 }}>
                                        {candidateResume.skills.split(",").map((skill: string) => (
                                            <Chip 
                                                key={skill} 
                                                label={skill.trim()} 
                                                size="small" 
                                                sx={{ backgroundColor: "#e0f2fe", color: "#0369a1", fontWeight: 600, borderRadius: "6px" }} 
                                            />
                                        ))}
                                    </Box>
                                ) : (
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>No distinct skills parsed from resume.</Typography>
                                )}

                                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#0f172a", mb: 1.5 }}>
                                    Extracted Resume Text:
                                </Typography>
                                <Paper 
                                    variant="outlined" 
                                    sx={{ 
                                        p: 2.5, 
                                        borderRadius: "12px", 
                                        backgroundColor: "#f8fafc", 
                                        maxHeight: "220px", 
                                        overflowY: "auto",
                                        fontFamily: "monospace",
                                        fontSize: "12px",
                                        whiteSpace: "pre-line",
                                        lineHeight: 1.5
                                    }}
                                >
                                    {candidateResume.raw_text}
                                </Paper>
                            </Box>
                        ) : null}
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 3 }}>
                        <Button onClick={handleCloseResumeModal} variant="contained" sx={{ borderRadius: "10px" }}>
                            Close Preview
                        </Button>
                    </DialogActions>
                </Dialog>
            </Box>
        </Box>
    );
}