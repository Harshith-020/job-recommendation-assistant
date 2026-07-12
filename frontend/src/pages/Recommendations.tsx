import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Toolbar,
    Typography,
    Paper,
    Button,
    Grid,
    Card,
    CardContent,
    CircularProgress,
    Alert,
    LinearProgress,
    Chip
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import DescriptionIcon from "@mui/icons-material/Description";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getRecommendations, recalculateRecommendations } from "../services/recommendationService";
import { getMyResume } from "../services/resumeService";

export default function Recommendations() {
    const navigate = useNavigate();
    const [recs, setRecs] = useState<any[]>([]);
    const [resumeUploaded, setResumeUploaded] = useState(false);
    const [resumeSkills, setResumeSkills] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [recalcLoading, setRecalcLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const checkResumeAndLoadRecs = async () => {
        setLoading(true);
        setError("");
        try {
            try {
                const activeResume = await getMyResume();
                setResumeUploaded(true);
                if (activeResume && activeResume.skills) {
                    setResumeSkills(activeResume.skills.split(", ").map((s: string) => s.toLowerCase().trim()));
                }
                
                const data = await getRecommendations();
                setRecs(data);
            } catch (e) {
                setResumeUploaded(false);
            }
        } catch (err: any) {
            console.error(err);
            setError("Failed to fetch recommendation list.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkResumeAndLoadRecs();
    }, []);

    const handleRecalculate = async () => {
        setRecalcLoading(true);
        setError("");
        setMessage("");
        try {
            await recalculateRecommendations();
            setMessage("Matches recalculated successfully!");
            const data = await getRecommendations();
            setRecs(data);
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.detail || "Failed to recalculate matches.");
        } finally {
            setRecalcLoading(false);
        }
    };

    const getProgressColor = (score: number) => {
        if (score >= 0.6) return "success";
        if (score >= 0.3) return "warning";
        return "error";
    };

    const getScoreBadgeStyles = (score: number) => {
        if (score >= 0.6) {
            return { backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" };
        }
        if (score >= 0.3) {
            return { backgroundColor: "rgba(245, 158, 11, 0.08)", color: "#f59e0b" };
        }
        return { backgroundColor: "rgba(239, 68, 68, 0.08)", color: "#ef4444" };
    };

    const getSkillStatus = (jobRequirements: string) => {
        if (!jobRequirements) return { matched: [], missing: [] };
        
        const reqs = jobRequirements.split(",").map(r => r.trim()).filter(r => r.length > 0);
        const matched: string[] = [];
        const missing: string[] = [];
        
        reqs.forEach(req => {
            if (resumeSkills.includes(req.toLowerCase())) {
                matched.push(req);
            } else {
                missing.push(req);
            }
        });
        
        return { matched, missing };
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
                            Smart Matches
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Semantic recommendations tailored to your uploaded resume, sorted by similarity score.
                        </Typography>
                    </Box>
                    {resumeUploaded && (
                        <Button
                            variant="contained"
                            startIcon={<RefreshIcon />}
                            onClick={handleRecalculate}
                            disabled={recalcLoading}
                            sx={{ textTransform: "none", backgroundColor: "#6366f1", px: 3, py: 1.2, borderRadius: "12px", "&:hover": { backgroundColor: "#4f46e5" } }}
                        >
                            {recalcLoading ? <CircularProgress size={24} color="inherit" /> : "Recalculate Matches"}
                        </Button>
                    )}
                </Box>

                {error && <Alert severity="error" sx={{ mb: 3, borderRadius: "12px" }}>{error}</Alert>}
                {message && <Alert severity="success" sx={{ mb: 3, borderRadius: "12px" }}>{message}</Alert>}

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                        <CircularProgress />
                    </Box>
                ) : !resumeUploaded ? (
                    <Paper sx={{ p: 6, textAlign: "center", borderRadius: "20px", border: "1px solid rgba(226, 232, 240, 0.8)" }}>
                        <DescriptionIcon sx={{ fontSize: 64, color: "#6366f1", mb: 2, opacity: 0.5 }} />
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                            Resume Required
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            Please upload your resume in PDF format first so we can analyze your profile.
                        </Typography>
                        <Button
                            variant="contained"
                            onClick={() => navigate("/resume")}
                            sx={{ textTransform: "none", backgroundColor: "#6366f1", borderRadius: "10px", "&:hover": { backgroundColor: "#4f46e5" } }}
                        >
                            Upload Resume
                        </Button>
                    </Paper>
                ) : (
                    <Grid container spacing={3}>
                        {recs.length === 0 ? (
                            <Grid size={12}>
                                <Paper sx={{ p: 6, textAlign: "center", borderRadius: "20px", border: "1px solid rgba(226, 232, 240, 0.8)" }}>
                                    <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        No recommendations available. Please make sure there are jobs posted in the system.
                                    </Typography>
                                </Paper>
                            </Grid>
                        ) : (
                            recs.map((rec) => {
                                const matchPercent = Math.round(rec.score * 100);
                                const job = rec.job;
                                const { matched, missing } = getSkillStatus(job.requirements || "");
                                const badgeStyle = getScoreBadgeStyles(rec.score);
                                return (
                                    <Grid size={12} key={rec.id}>
                                        <Card sx={{ border: "1px solid rgba(226, 232, 240, 0.8)" }}>
                                            <CardContent sx={{ p: 4 }}>
                                                <Grid container spacing={4}>
                                                    <Grid size={{ xs: 12, md: 8 }}>
                                                        <Box sx={{ mb: 2.5 }}>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 0.5 }}>
                                                                {job.title}
                                                            </Typography>
                                                            <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 600 }}>
                                                                {job.company}
                                                            </Typography>
                                                        </Box>
                                                        <Box sx={{ display: "flex", gap: 1, mb: 3, flexWrap: "wrap" }}>
                                                            {job.location && (
                                                                <Chip icon={<LocationOnIcon sx={{ color: "#475569" }} />} label={job.location} variant="outlined" size="small" sx={{ borderRadius: "8px", fontWeight: 500 }} />
                                                            )}
                                                            {job.salary && (
                                                                <Chip icon={<AttachMoneyIcon sx={{ color: "#14b8a6" }} />} label={job.salary} size="small" sx={{ borderRadius: "8px", fontWeight: 600, backgroundColor: "rgba(20, 184, 166, 0.08)", color: "#14b8a6" }} />
                                                            )}
                                                        </Box>
                                                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6, whiteSpace: "pre-line" }}>
                                                            {job.description}
                                                        </Typography>
                                                    </Grid>
                                                    
                                                    <Grid size={{ xs: 12, md: 4 }} sx={{ display: "flex", flexDirection: "column", justifyContent: "center", borderLeft: { md: "1px solid rgba(226, 232, 240, 0.8)" }, pl: { md: 4 } }}>
                                                        <Paper sx={{ p: 2, borderRadius: "12px", ...badgeStyle, textAlign: "center", mb: 3, boxShadow: "none", border: "1px solid rgba(0,0,0,0.03)" }}>
                                                            <Typography variant="caption" sx={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px" }}>
                                                                Match Score
                                                            </Typography>
                                                            <Typography variant="h4" sx={{ fontWeight: 800, my: 0.5 }}>
                                                                {matchPercent}%
                                                            </Typography>
                                                            <LinearProgress
                                                                variant="determinate"
                                                                value={matchPercent}
                                                                color={getProgressColor(rec.score)}
                                                                sx={{ height: 6, borderRadius: 3, backgroundColor: "rgba(0,0,0,0.05)", mt: 1 }}
                                                            />
                                                        </Paper>
                                                        
                                                        {job.requirements && (
                                                            <Box>
                                                                <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontWeight: 700, mb: 1 }}>
                                                                    Skill Match Breakdown:
                                                                </Typography>
                                                                
                                                                {matched.length > 0 && (
                                                                    <Box sx={{ mb: 1.5 }}>
                                                                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                                            {matched.map(skill => (
                                                                                <Chip 
                                                                                    key={skill} 
                                                                                    label={skill} 
                                                                                    size="small" 
                                                                                    color="success"
                                                                                    icon={<CheckCircleIcon style={{ fontSize: "14px" }} />}
                                                                                    sx={{ borderRadius: "6px", height: "22px", fontSize: "0.75rem", fontWeight: 500 }} 
                                                                                />
                                                                            ))}
                                                                        </Box>
                                                                    </Box>
                                                                )}
                                                                
                                                                {missing.length > 0 && (
                                                                    <Box>
                                                                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                                                            {missing.map(skill => (
                                                                                <Chip 
                                                                                    key={skill} 
                                                                                    label={skill} 
                                                                                    size="small" 
                                                                                    variant="outlined"
                                                                                    icon={<ErrorIcon style={{ fontSize: "14px", color: "#64748b" }} />}
                                                                                    sx={{ borderRadius: "6px", height: "22px", fontSize: "0.75rem", fontWeight: 500, borderColor: "rgba(0,0,0,0.08)", color: "#64748b" }} 
                                                                                />
                                                                            ))}
                                                                        </Box>
                                                                    </Box>
                                                                )}
                                                            </Box>
                                                        )}
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                );
                            })
                        )}
                    </Grid>
                )}
            </Box>
        </Box>
    );
}
