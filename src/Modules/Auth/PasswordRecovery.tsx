import { useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
    Alert,
    Box,
    Button,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { ArrowBackRounded, LockOutlined, MailOutlineRounded } from "@mui/icons-material";
import api from "../../API/api";
import "./auth-neumorphic.css";

const PasswordRecovery = () => {
    const { token } = useParams<{ token: string }>();
    const navigate = useNavigate();
    const isReset = Boolean(token);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setSuccess(null);

        if (isReset && password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);
        try {
            if (token) {
                const response = await api.put(`/auth/reset-password/${token}`, {
                    password,
                    confirmPassword,
                });
                setSuccess(response.data.message || "Password reset successfully.");
            } else {
                const response = await api.post("/auth/forgot-password", { email });
                setSuccess(response.data.message || "Password reset email sent.");
            }
        } catch (requestError) {
            const message = axios.isAxiosError<{ message?: string }>(requestError)
                ? requestError.response?.data?.message
                : undefined;
            setError(message || "We couldn't complete your request. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className="auth-layout auth-layout--recovery">
            <Box className="auth-page auth-page--recovery">
                <Box className="auth-card auth-card--recovery">
                    <Stack spacing={2.5}>
                        <Box sx={{ textAlign: "center" }}>
                            <Box
                                sx={{
                                    width: 52,
                                    height: 52,
                                    mx: "auto",
                                    mb: 2,
                                    display: "grid",
                                    placeItems: "center",
                                    borderRadius: "17px",
                                    color: "#fff",
                                    background: "linear-gradient(135deg,#159fe3,#2472dc)",
                                    boxShadow: "0 6px 0 #1b5ab9, 0 11px 18px rgba(37,99,235,.24)",
                                }}
                            >
                                {isReset ? <LockOutlined /> : <MailOutlineRounded />}
                            </Box>
                            <Typography variant="h5" sx={{ fontWeight: 700, color: "#17233b" }}>
                                {isReset ? "Set a new password" : "Forgot your password?"}
                            </Typography>
                            <Typography sx={{ mt: 1, color: "#66758b", lineHeight: 1.6 }}>
                                {isReset
                                    ? "Choose a new password for your AlgoSaathi account."
                                    : "Enter your account email and we’ll send you a password reset link."}
                            </Typography>
                        </Box>

                        {error && <Alert severity="error">{error}</Alert>}
                        {success && <Alert severity="success">{success}</Alert>}

                        {!success && (
                            <Box component="form" onSubmit={handleSubmit}>
                                <Stack spacing={2}>
                                    {isReset ? (
                                        <>
                                            <TextField
                                                label="New password"
                                                type="password"
                                                value={password}
                                                onChange={(event) => setPassword(event.target.value)}
                                                autoComplete="new-password"
                                                required
                                                fullWidth
                                                slotProps={{ htmlInput: { minLength: 6 } }}
                                            />
                                            <TextField
                                                label="Confirm new password"
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(event) => setConfirmPassword(event.target.value)}
                                                autoComplete="new-password"
                                                required
                                                fullWidth
                                                slotProps={{ htmlInput: { minLength: 6 } }}
                                            />
                                            <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                                Use at least 6 characters, including uppercase, lowercase, and a number.
                                            </Typography>
                                        </>
                                    ) : (
                                        <TextField
                                            label="Email address"
                                            type="email"
                                            value={email}
                                            onChange={(event) => setEmail(event.target.value)}
                                            autoComplete="email"
                                            required
                                            fullWidth
                                        />
                                    )}
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        fullWidth
                                        disabled={loading}
                                        sx={{ minHeight: 54, textTransform: "none", fontSize: 16, fontWeight: 700 }}
                                    >
                                        {loading
                                            ? "Please wait..."
                                            : isReset
                                                ? "Reset password"
                                                : "Send reset link"}
                                    </Button>
                                </Stack>
                            </Box>
                        )}

                        {success && (
                            <Button
                                variant="contained"
                                onClick={() => navigate("/login", { replace: true })}
                                sx={{ minHeight: 54, textTransform: "none", fontWeight: 700 }}
                            >
                                Return to sign in
                            </Button>
                        )}

                        {!isReset && !success && (
                            <Button
                                startIcon={<ArrowBackRounded />}
                                onClick={() => navigate("/login")}
                                sx={{ alignSelf: "center", textTransform: "none", color: "#49627f" }}
                            >
                                Back to sign in
                            </Button>
                        )}
                    </Stack>
                </Box>
            </Box>
        </Box>
    );
};

export default PasswordRecovery;
