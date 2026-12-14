import {
    Box,
    Typography,
    Stack,
    Button,
} from "@mui/material";

import {
    CheckCircleOutlined,
    CodeRounded,
} from "@mui/icons-material";

import { useLocation, useNavigate } from "react-router-dom";
import Signup from "./Signup";
import Login from "./Login";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import "./auth-neumorphic.css";


const AuthLayout = () => {
    const navigate = useNavigate()

    const location = useLocation();
    const showloginForm = location.pathname === "/login";

    const handlBackHome = () => {
        navigate("/algosaathi")
    }

    return (
        <Box
            className={`auth-layout ${showloginForm ? "auth-layout--login" : "auth-layout--signup"}`}
            sx={{
                fontFamily: "Verdana, Geneva, sans-serif",
                "& *": {
                    fontFamily: "Verdana, Geneva, sans-serif !important",
                },
                width: "100%",
                height: {
                    xs: "100dvh",
                    md: "100vh"
                },
                minHeight: {
                    xs: "100dvh",
                    md: "100vh",
                },

                position: "relative",

                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                overflowX: "hidden",
                overflowY: {
                    xs: "auto",
                    md: "hidden"
                },
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                "&::-webkit-scrollbar": {
                    display: "none",
                },

                boxSizing: "border-box",

                background: "radial-gradient(ellipse at 18% 18%, rgba(255,255,255,0.9), transparent 38%), radial-gradient(ellipse at 84% 78%, rgba(190, 211, 245, 0.45), transparent 34%), linear-gradient(135deg, #e9edf4 0%, #e2e7ef 52%, #edf1f7 100%)",

                px: {
                    xs: 1.5,
                    sm: 3,
                    md: 4
                },

                py: {
                    xs: 2,
                    md: 2
                },

            }}
        >
            {/* =====================================================
                MAIN CONTAINER
            ====================================================== */}

            <Box
                className="auth-layout__container"
                sx={{
                    width: "100%",
                    maxWidth: 1200,
                    my: { xs: "auto", md: 0 },

                    height: {
                        xs: "auto",
                        md: "calc(100vh - 40px)"
                    },

                    maxHeight: {
                        md: "calc(100vh - 40px)"
                    },

                    display: {
                        xs: "block",
                        md: "grid"
                    },

                    gridTemplateColumns: {
                        md: "0.9fr 1.1fr"
                    },

                    position: "relative",

                    zIndex: 2,

                    overflow: {
                        xs: "visible",
                        md: "hidden"
                    },

                    borderRadius: {
                        xs: 3,
                        md: 5
                    },

                    /*
                    No border
                    No hard card
                    */

                    background: "transparent",

                    backdropFilter:
                        "blur(20px)",

                    WebkitBackdropFilter:
                        "blur(20px)"
                }}
            >
                {/* =================================================
                    LEFT SIDE
                ================================================== */}

                <Box
                    className="auth-layout__intro"
                    sx={{
                        display: {
                            xs: "none",
                            md: "flex"
                        },

                        flexDirection:
                            "column",

                        justifyContent:
                            "space-between",

                        p: {
                            md: 5,
                            lg: 6
                        },

                        position: "relative",

                        color: "#17233b",
                        height:"90%",
                        // borderRight:"3px solid white",

                        //  background: "linear-gradient(90deg, rgba(0, 0, 82, 1) 0%, rgba(25, 25, 158, 1) 60%, rgba(0, 0, 82, 1) 100%)",

                        overflow: "hidden"
                    }}
                >
                    {/* Decorative ring */}

                    <Box
                        sx={{
                            position:
                                "absolute",

                            width: 220,
                            height: 220,

                            borderRadius:
                                "50%",

                            border:
                                "1px solid rgba(255, 255, 255, 0.82)",

                            right: -100,
                            top: 80,

                            opacity: 0.8
                        }}
                    />

                    <Box
                        sx={{
                            position:
                                "absolute",

                            width: 150,
                            height: 150,

                            borderRadius:
                                "50%",

                            border:
                                "1px solid rgba(255,255,255,0.10)",

                            right: -55,
                            top: 115
                        }}
                    />

                    <Button startIcon={<ArrowBackIcon />}  variant="outlined" sx={{ width: "30%", color: "white", outline: "none", border: "1px solid white" }} onClick={handlBackHome}  >Back</Button>

                    {/* Logo */}

                    <Box
                        sx={{
                            position:
                                "relative",

                            zIndex: 2
                        }}
                    >
                        <Stack
                            direction="row"
                            sx={{
                                alignItems:
                                    "center"
                            }}
                            spacing={1.5}
                        >
                            <Box
                                sx={{
                                    width: 44,
                                    height: 44,

                                    borderRadius:
                                        "13px",

                                    display:
                                        "flex",

                                    alignItems:
                                        "center",

                                    justifyContent:
                                        "center",

                                    background:
                                        "linear-gradient(135deg,#38bdf8,#2563eb)",

                                    boxShadow:
                                        "0 10px 30px rgba(14,165,233,0.30)"
                                }}
                            >
                                <CodeRounded
                                    sx={{
                                        fontSize: 27,
                                        color:
                                            "#001a12"
                                    }}
                                />
                            </Box>

                            <Typography
                                sx={{
                                    fontSize: 24,
                                    fontWeight: 800,
                                    letterSpacing:
                                        "-0.5px"
                                }}
                            >
                                AlgoSaathi
                            </Typography>
                        </Stack>
                    </Box>

                    {/* Main text */}

                    <Box
                        className="auth-layout__message"
                        sx={{
                            position:
                                "relative",

                            zIndex: 2,

                            maxWidth: 420
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: {
                                    md: 30,
                                    lg: 36
                                },

                                lineHeight:
                                    1.08,

                                fontWeight: 600,

                                letterSpacing:
                                    "-1.5px",

                                mb: 2
                            }}
                        >
                            Build.
                            <br />
                            Business/Career.
                            <br />

                            <Box
                                component="span"
                                sx={{
                                    background:
                                        "linear-gradient(90deg,#38bdf8,#60a5fa)",

                                    backgroundClip:
                                        "text",

                                    WebkitBackgroundClip:
                                        "text",

                                    WebkitTextFillColor:
                                        "transparent"
                                }}
                            >
                                Become Better.
                            </Box>
                        </Typography>

                        <Typography
                            sx={{
                                color:
                                    "rgba(255,255,255,0.65)",

                                fontSize: 15,

                                lineHeight:
                                    1.65,

                                mb: 3
                            }}
                        >
                            Your technology partner for building smarter digital solutions, growing your business, and creating real impact
                        </Typography>

                        <Stack spacing={1.5}>
                            {[
                                "Practice DSA problems",
                                "Track your coding progress",
                                "Build stronger problem-solving skills"
                            ].map(
                                (item) => (
                                    <Stack
                                        key={item}
                                        direction="row"
                                        spacing={1.2}
                                        sx={{ alignItems: "center" }}
                                    >
                                        <CheckCircleOutlined
                                            sx={{
                                                color:
                                                    "#38bdf8",
                                                fontSize: 19
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                fontSize: 13.5,
                                                color:
                                                    "rgba(255,255,255,0.78)"
                                            }}
                                        >
                                            {item}
                                        </Typography>
                                    </Stack>
                                )
                            )}
                        </Stack>
                    </Box>

                    {/* Footer */}

                    <Typography
                        sx={{
                            position:
                                "relative",

                            zIndex: 2,

                            fontSize: 12,

                            color:
                                "rgba(255,255,255,0.38)"
                        }}
                    >
                        ©{" "}
                        {new Date().getFullYear()}{" "}
                        AlgoSaathi
                    </Typography>
                </Box>

                {/* =================================================
                    RIGHT SIDE
                ================================================== */}
                {
                    showloginForm ? <Login /> : <Signup />
                }

            </Box>
        </Box>
    );
};

export default AuthLayout;