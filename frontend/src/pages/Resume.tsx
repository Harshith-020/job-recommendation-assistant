import { useState, useEffect } from "react";
import {
    Box,
    Toolbar,
    Typography,
    Paper,
    Button,
    Grid,
    Chip,
    Alert,
    CircularProgress,
    Divider,
    Card,
    CardContent
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getMyResume, uploadResume } from "../services/resumeService";

export default function Resume() {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [resume, setResume] = useState<any>(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const fetchResume = async () => {
        setFetching(true);
        try {
            const data = await getMyResume();
            setResume(data);
        } catch (e) {
            setResume(null);
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        fetchResume();
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            if (selectedFile.type !== "application/pdf") {
                setError("Please select a PDF file.");
                setFile(null);
                return;
            }
            setFile(selectedFile);
            setError("");
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setLoading(true);
        setError("");
        setMessage("");
        try {
            const res = await uploadResume(file);
            setMessage("Resume uploaded and parsed successfully!");
            setResume(res.resume);
            setFile(null);
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.detail || "Failed to upload resume.");
        } finally {
            setLoading(false);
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

                <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#0f172a", mb: 1, letterSpacing: "-0.5px" }}>
                        Manage Resume
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Upload your PDF resume. Our parsing engine will extract text and identify key technical skills.
                    </Typography>
                </Box>

                {error && <Alert severity="error" sx={{ mb: 3, borderRadius: "12px" }}>{error}</Alert>}
                {message && <Alert severity="success" sx={{ mb: 3, borderRadius: "12px" }}>{message}</Alert>}

                {fetching ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                        <CircularProgress />
                    </Box>
                ) : (
                    <Grid container spacing={4}>
                        {/* File Upload Zone */}
                        <Grid size={{ xs: 12, md: resume ? 5 : 12 }}>
                            <Paper
                                sx={{
                                    p: 4,
                                    borderRadius: "20px",
                                    border: "2px dashed #6366f1",
                                    textAlign: "center",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    backgroundColor: "rgba(99, 102, 241, 0.01)",
                                    minHeight: "320px",
                                    boxShadow: "none",
                                    transition: "all 0.3s ease",
                                    "&:hover": {
                                        backgroundColor: "rgba(99, 102, 241, 0.03)",
                                        borderColor: "#4f46e5"
                                    }
                                }}
                            >
                                <Box sx={{ p: 2, borderRadius: "50%", backgroundColor: "rgba(99, 102, 241, 0.08)", color: "#6366f1", mb: 2 }}>
                                    <CloudUploadIcon sx={{ fontSize: 48 }} />
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}>
                                    Select PDF Resume
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                    Drag & drop or browse from folder
                                </Typography>

                                <input
                                    accept="application/pdf"
                                    style={{ display: "none" }}
                                    id="resume-file-input"
                                    type="file"
                                    onChange={handleFileChange}
                                />
                                <label htmlFor="resume-file-input">
                                    <Button variant="outlined" component="span" sx={{ textTransform: "none", borderColor: "#6366f1", color: "#6366f1", borderRadius: "10px", px: 3 }}>
                                        Browse Files
                                    </Button>
                                </label>

                                {file && (
                                    <Box sx={{ mt: 3, width: "100%", maxWidth: "300px" }}>
                                        <Paper sx={{ p: 2, display: "flex", alignItems: "center", gap: 1.5, mb: 2, backgroundColor: "#ffffff", border: "1px solid rgba(226, 232, 240, 0.8)", borderRadius: "12px" }}>
                                            <InsertDriveFileIcon color="primary" />
                                            <Typography variant="body2" noWrap sx={{ flexGrow: 1, textAlign: "left", fontWeight: 500, color: "text.primary" }}>
                                                {file.name}
                                            </Typography>
                                        </Paper>
                                        <Button
                                            fullWidth
                                            variant="contained"
                                            disabled={loading}
                                            onClick={handleUpload}
                                            sx={{ textTransform: "none", backgroundColor: "#6366f1", borderRadius: "12px", py: 1.2, fontWeight: 600, "&:hover": { backgroundColor: "#4f46e5" } }}
                                        >
                                            {loading ? <CircularProgress size={24} color="inherit" /> : "Upload & Parse"}
                                        </Button>
                                    </Box>
                                )}
                            </Paper>
                        </Grid>

                        {/* Parsed Details display */}
                        {resume && (
                            <Grid size={{ xs: 12, md: 7 }}>
                                <Card sx={{ borderRadius: "20px" }}>
                                    <CardContent sx={{ p: 4 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}>
                                            Active Resume
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" gutterBottom>
                                            Uploaded: {new Date(resume.created_at).toLocaleDateString()}
                                        </Typography>
                                        <Paper sx={{ p: 2, display: "flex", alignItems: "center", gap: 1.5, my: 3, backgroundColor: "rgba(99, 102, 241, 0.03)", border: "1px solid rgba(99,102,241,0.08)", borderRadius: "12px", boxShadow: "none" }}>
                                            <InsertDriveFileIcon sx={{ color: "#6366f1" }} />
                                            <Typography variant="body2" sx={{ fontWeight: 600, color: "#6366f1" }} noWrap>
                                                {resume.filename}
                                            </Typography>
                                        </Paper>

                                        <Divider sx={{ my: 3 }} />

                                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#0f172a", mb: 1.5 }}>
                                            Extracted Skills
                                        </Typography>
                                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3.5 }}>
                                            {resume.skills ? (
                                                resume.skills.split(", ").map((skill: string) => (
                                                    <Chip key={skill} label={skill} color="primary" variant="outlined" size="small" sx={{ borderRadius: "8px", fontWeight: 500 }} />
                                                ))
                                            ) : (
                                                <Typography variant="body2" color="text.secondary">
                                                    No skills found. Upload a text-rich PDF resume.
                                                </Typography>
                                            )}
                                        </Box>

                                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#0f172a", mb: 1.5 }}>
                                            Parsed Text Content
                                        </Typography>
                                        <Box
                                            sx={{
                                                p: 2.5,
                                                maxHeight: "220px",
                                                overflowY: "auto",
                                                backgroundColor: "#f8fafc",
                                                borderRadius: "12px",
                                                border: "1px solid rgba(226, 232, 240, 0.8)",
                                                whiteSpace: "pre-line",
                                                fontSize: "0.875rem",
                                                color: "text.secondary",
                                                lineHeight: 1.6
                                            }}
                                        >
                                            {resume.raw_text}
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        )}
                    </Grid>
                )}
            </Box>
        </Box>
    );
}
