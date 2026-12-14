import { useState } from "react";
import {
    Box,
    Button,
    Typography,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link, useLocation } from "react-router-dom";

const navItems = [
    { label: "Templates", to: "/templates" },
    { label: "Courses", to: "/availablecourses" },
    { label: "Create Complaint", to: "/signup" },
    { label: "News", to: "/news" },
    { label: "Contact", to: "/contact" },
];

const PublicHeader = () => {
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const navLinkStyles = (isActive: boolean) => ({
        fontSize: {
            xs: isActive ? 13 : 12,
            md: isActive ? 13 : 12,
            lg: isActive ? 15 : 14,
        },
        color: isActive ? "#ffffff" : "#172033",
        background: isActive ? "var(--theme-gradient)" : "transparent",
        cursor: "pointer",
        fontWeight: 400,
        textDecoration: "none",
        whiteSpace: "nowrap",
        borderRadius: "999px",
        px: 0.75,
        py: 0.5,
        boxShadow: isActive ? "0 4px 12px rgba(37,99,235,0.18)" : "none",
        transition: "color 180ms ease, background 180ms ease, box-shadow 180ms ease, transform 180ms ease",
        "&:hover": {
            color: isActive ? "#ffffff" : "var(--theme-accent)",
            background: "var(--theme-card-gradient)",
            boxShadow: "0 4px 12px rgba(63,83,117,0.1)",
            transform: "translateY(-2px)",
        },
    });

    const drawer = (
        <Box sx={{ p: 2, background: "#ffffff", color: "#172033", minHeight: "100%" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Box component={Link} to="/algosaathi" aria-label="AlgoSaathi home" sx={{ display: "flex" }}>
                    <Box component="img" src="/logo.png" alt="AlgoSaathi" className="app-brand-logo" sx={{ width: 48, height: 48 }} />
                </Box>
                <IconButton onClick={handleDrawerToggle} sx={{ color: "#172033" }}>
                    <CloseIcon />
                </IconButton>
            </Box>
            <Divider sx={{ borderColor: "rgba(15,23,42,0.12)", mb: 2 }} />
            <List sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                {navItems.map((item) => {
                    const isActive = location.pathname === item.to;
                    return (
                        <ListItem key={item.to} disablePadding>
                            <ListItemButton
                                component={Link}
                                to={item.to}
                                onClick={handleDrawerToggle}
                                sx={{
                                    borderRadius: 2,
                                    px: 1,
                                    py: 0.5,
                                    transition: "transform 180ms ease, background 180ms ease, box-shadow 180ms ease",
                                    "&.Mui-selected": {
                                        color: "#ffffff",
                                        background: "var(--theme-gradient)",
                                        boxShadow: "5px 6px 14px var(--theme-shadow)",
                                    },
                                    "&.Mui-selected:hover": {
                                        background: "var(--theme-gradient)",
                                    },
                                    "&:hover": {
                                        background: "var(--theme-card-gradient)",
                                        transform: "translateX(3px)",
                                    },
                                }}
                                selected={isActive}
                            >
                                <ListItemText
                                    primary={item.label}
                                    sx={{
                                        "& .MuiTypography-root": {
                                            fontWeight: 400,
                                            fontSize: isActive ? 15 : 14,
                                            color: "inherit",
                                            px: 0.5,
                                            py: 0.25,
                                        },
                                    }}
                                />
                                {isActive && (
                                    <Box sx={{ width: 8, height: 8, borderRadius: "50%", background: "var(--theme-gradient)", mr: 1 }} />
                                )}
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>
            <Divider sx={{ borderColor: "rgba(15,23,42,0.12)", my: 2 }} />
            <Button
                component={Link}
                to="/signup"
                variant="contained"
                fullWidth
                onClick={handleDrawerToggle}
                sx={{
                    fontWeight: 700,
                    borderRadius: 2,
                    textTransform: "none",
                    fontSize:{
                        md:20,
                        sx:16,
                        lg:22
                    },
                    py: 1.2,
                }}
            >
                Sign Up
            </Button>
        </Box>
    );

    return (
        <Box
            component="header"
            sx={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1200,
                py: 1,
                px: { xs: 3, md: 6 },
                backdropFilter: "blur(18px)",
                background: "rgba(242,246,251,0.88)",
                color: "#172033",
                borderBottom: "1px solid rgba(148, 163, 184, 0.24)",
                boxShadow: "0 4px 14px rgba(63,83,117,.08)",
            }}
        >
            <Box
                sx={{
                    maxWidth: 1400,
                    mx: "auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                }}
            >
                <Box
                    component={Link}
                    to="/algosaathi"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        textDecoration: "none",
                        color: "inherit",
                        whiteSpace: "nowrap",
                    }}
                    aria-label="AlgoSaathi home"
                >
                    <Box component="img" src="/logo.png" alt="AlgoSaathi" className="app-brand-logo" sx={{ width: { xs: 48, md: 56 }, height: { xs: 48, md: 56 } }} />
                </Box>

                <Box
                    sx={{
                        display: { xs: "none", md: "flex" },
                        alignItems: "center",
                        gap: 0.75,
                    }}
                >
                    {navItems?.map((item) => {
                        const isActive = location.pathname === item.to;

                        return (
                            <Typography
                                key={item.to}
                                component={Link}
                                to={item.to}
                                sx={navLinkStyles(isActive)}
                            >
                                {item.label}
                            </Typography>
                        );
                    })}

                    <Button
                        component={Link}
                        to="/signup"
                        variant="outlined"
                        sx={{
                            px: 3,
                            py: 1,
                            fontWeight: 700,
                            borderRadius: 2,
                            textTransform: "none",
                        }}
                    >
                        Sign Up
                    </Button>
                </Box>

                <IconButton
                    onClick={handleDrawerToggle}
                    sx={{
                        display: { xs: "flex", md: "none" },
                        color: "#172033",
                        border: "1px solid rgba(15,23,42,0.16)",
                        borderRadius: 2,
                    }}
                    aria-label="Open navigation menu"
                >
                    <MenuIcon />
                </IconButton>
            </Box>

            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: "block", md: "none" },
                    "& .MuiDrawer-paper": {
                        boxSizing: "border-box",
                        width: 280,
                        background: "#ffffff",
                    },
                }}
            >
                {drawer}
            </Drawer>
        </Box>
    );
};

export default PublicHeader;