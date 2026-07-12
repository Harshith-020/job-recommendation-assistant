import { useState, useEffect } from "react";
import {
    Box,
    Toolbar,
    Typography,
    Paper,
    Button,
    Grid,
    Card,
    CardContent,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
    CircularProgress,
    Chip
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getJobs, createJob } from "../services/jobService";
import { applyToJob, getApplications } from "../services/applicationService";

export default function Jobs() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [appliedJobIds, setAppliedJobIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    
    // Get user details and role
    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;
    const userRole = user?.role || "candidate";
    
    // Form fields
    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [requirements, setRequirements] = useState("");
    const [salary, setSalary] = useState("");
    
    const [formLoading, setFormLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchJobsList = async () => {
        setLoading(true);
        try {
            const data = await getJobs();
            setJobs(data);
            
            if (userRole === "candidate") {
                const apps = await getApplications();
                setAppliedJobIds(apps.map((app: any) => app.job_id));
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobsList();
    }, []);

    const handleApply = async (jobId: number) => {
        try {
            await applyToJob(jobId);
            setAppliedJobIds(prev => [...prev, jobId]);
            setMessage("Application submitted successfully!");
            setTimeout(() => setMessage(""), 3000);
        } catch (err: any) {
            setError(err.response?.data?.detail || "Failed to submit application.");
            setTimeout(() => setError(""), 3000);
        }
    };

    const handleOpen = () => {
        setOpen(true);
        setError("");
        setMessage("");
    };

    const handleClose = () => {
        setOpen(false);
        setTitle("");
        setCompany("");
        setLocation("");
        setDescription("");
        setRequirements("");
        setSalary("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !company || !description) {
            setError("Title, Company and Description are required.");
            return;
        }
        setFormLoading(true);
        setError("");
        try {
            await createJob({
                title,
                company,
                location,
                description,
                requirements,
                salary
            });
            setMessage("Job listing created successfully!");
            handleClose();
            fetchJobsList();
        } catch (err: any) {
            setError(err.response?.data?.detail || "Failed to create job listing.");
        } finally {
            setFormLoading(false);
        }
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

                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4, flexWrap: "wrap", gap: 2 }}>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: "#0f172a", mb: 1, letterSpacing: "-0.5px" }}>
                            Explore Opportunities
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Browse existing jobs in our database or add new ones to check resume relevance.
                        </Typography>
                    </Box>
                    {(userRole === "recruiter" || userRole === "admin") && (
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={handleOpen}
                            sx={{ textTransform: "none", backgroundColor: "#6366f1", px: 3, py: 1.2, borderRadius: "12px", "&:hover": { backgroundColor: "#4f46e5" } }}
                        >
                            Add Job Post
                        </Button>
                    )}
                </Box>

                {message && <Alert severity="success" sx={{ mb: 3, borderRadius: "12px" }}>{message}</Alert>}
                {error && <Alert severity="error" sx={{ mb: 3, borderRadius: "12px" }}>{error}</Alert>}

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <Grid container spacing={3}>
                        {jobs.length === 0 ? (
                            <Grid size={12}>
                                <Paper sx={{ p: 6, textAlign: "center", borderRadius: "20px", border: "1px solid rgba(226, 232, 240, 0.8)" }}>
                                    <BusinessCenterIcon sx={{ fontSize: 48, color: "#6366f1", mb: 2, opacity: 0.5 }} />
                                    <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        No job postings found.
                                    </Typography>
                                </Paper>
                            </Grid>
                        ) : (
                            jobs.map((job) => (
                                <Grid size={12} key={job.id}>
                                    <Card sx={{ border: "1px solid rgba(226, 232, 240, 0.8)" }}>
                                        <CardContent sx={{ p: 4.5 }}>
                                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2.5, flexWrap: "wrap", gap: 1.5 }}>
                                                <Box>
                                                    <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 0.5 }}>
                                                        {job.title}
                                                    </Typography>
                                                    <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 600 }}>
                                                        {job.company}
                                                    </Typography>
                                                </Box>
                                                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center" }}>
                                                    {job.location && (
                                                        <Chip icon={<LocationOnIcon sx={{ color: "#475569" }} />} label={job.location} variant="outlined" size="small" sx={{ borderRadius: "8px", fontWeight: 500 }} />
                                                    )}
                                                    {job.salary && (
                                                        <Chip icon={<AttachMoneyIcon sx={{ color: "#14b8a6" }} />} label={job.salary} size="small" sx={{ borderRadius: "8px", fontWeight: 600, backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" }} />
                                                    )}
                                                </Box>
                                            </Box>
                                            
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5, whiteSpace: "pre-line", lineHeight: 1.6 }}>
                                                {job.description}
                                            </Typography>
                                            
                                            {job.requirements && (
                                                <Box sx={{ mt: 2 }}>
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#0f172a", mb: 1.5 }}>
                                                        Technical Requirements:
                                                    </Typography>
                                                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                                                        {job.requirements.split(",").map((req: string) => (
                                                            <Chip key={req} label={req.trim()} size="small" sx={{ backgroundColor: "#f1f5f9", color: "#334155", borderRadius: "6px", fontWeight: 500 }} />
                                                        ))}
                                                    </Box>
                                                </Box>
                                            )}

                                            {/* Candidate Apply Action */}
                                            {(userRole === "candidate" || userRole === "admin") && (
                                                <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
                                                    {appliedJobIds.includes(job.id) ? (
                                                        <Chip label="Applied" color="success" sx={{ borderRadius: "8px", fontWeight: 600, px: 1.5, py: 2 }} />
                                                    ) : (
                                                        <Button
                                                            variant="contained"
                                                            color="primary"
                                                            onClick={() => handleApply(job.id)}
                                                            sx={{ borderRadius: "10px", textTransform: "none", px: 3, fontWeight: 600 }}
                                                        >
                                                            Apply Now
                                                        </Button>
                                                    )}
                                                </Box>
                                            )}
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))
                        )}
                    </Grid>
                )}

                <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                    <form onSubmit={handleSubmit}>
                        <DialogTitle sx={{ fontWeight: 700, color: "#0f172a", pt: 3 }}>Add Custom Job Post</DialogTitle>
                        <DialogContent sx={{ px: 3, pb: 3 }}>
                            {error && <Alert severity="error" sx={{ mb: 2, borderRadius: "10px" }}>{error}</Alert>}
                            <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        required
                                        label="Job Title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="e.g. Frontend Engineer"
                                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        required
                                        label="Company"
                                        value={company}
                                        onChange={(e) => setCompany(e.target.value)}
                                        placeholder="e.g. Google Inc."
                                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Location"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        placeholder="e.g. Remote / San Francisco"
                                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Salary Range"
                                        value={salary}
                                        onChange={(e) => setSalary(e.target.value)}
                                        placeholder="e.g. $100k - $130k"
                                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                    />
                                </Grid>
                                <Grid size={12}>
                                    <TextField
                                        fullWidth
                                        required
                                        multiline
                                        rows={4}
                                        label="Description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Describe responsibilities and requirements details..."
                                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                    />
                                </Grid>
                                <Grid size={12}>
                                    <TextField
                                        fullWidth
                                        label="Skills / Keywords (comma separated)"
                                        value={requirements}
                                        onChange={(e) => setRequirements(e.target.value)}
                                        placeholder="e.g. React, TypeScript, Git"
                                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                                    />
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions sx={{ px: 3, pb: 3 }}>
                            <Button onClick={handleClose} sx={{ borderRadius: "8px" }}>Cancel</Button>
                            <Button type="submit" variant="contained" sx={{ backgroundColor: "#6366f1", borderRadius: "10px", px: 3, "&:hover": { backgroundColor: "#4f46e5" } }}>
                                {formLoading ? <CircularProgress size={24} color="inherit" /> : "Save Opportunity"}
                            </Button>
                        </DialogActions>
                    </form>
                </Dialog>
            </Box>
        </Box>
    );
}
