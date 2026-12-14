import {
    Box,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
    Button,
    Tooltip,
    Drawer
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import BookIcon from "@mui/icons-material/Book";
import SchoolIcon from "@mui/icons-material/School";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import YouTubeIcon from '@mui/icons-material/YouTube';
import PaletteIcon from '@mui/icons-material/Palette';
import NewspaperIcon from "@mui/icons-material/Newspaper";
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import RouteRoundedIcon from '@mui/icons-material/RouteRounded';
import LogoutIcon from "@mui/icons-material/Logout";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { NavLink, useNavigate } from "react-router-dom";
import { getUserRole, clearAuthData } from "../utils/auth";
import type { JSX } from "@emotion/react/jsx-runtime";
import { type Role, Roles } from "../redux/auth/authTypes";

const drawerWidth = 260;

type SidebarProps = {
    mobileOpen: boolean;
    onMobileClose: () => void;
};

const menuItems: Array<{
    name: string;
    path: string;
    icon: JSX.Element;
    allowedRoles?: Role[];
}> = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <DashboardIcon />,
            allowedRoles: [Roles.USERS, Roles.ADMIN, Roles.STUDENT]
        },
       
        {
            name: "Users",
            path: "/users",
            icon: <PeopleAltIcon />,
            allowedRoles: [Roles.ADMIN]
        },
        {
            name: "Courses",
            path: "/admin/courses",
            icon: <SchoolIcon />,
            allowedRoles: [Roles.ADMIN]
        },
        {
            name: "Courses",
            path: "/courses",
            icon: <BookIcon />,
            allowedRoles: [Roles.STUDENT]
        },
        {
            name: "You Tube",
            path: "/youtubepost",
            icon: <YouTubeIcon />,
            allowedRoles: [Roles.ADMIN, Roles.STUDENT]
        },


        {
            name: "User Survey",
            path: "/users-survey",
            icon: <GroupAddIcon />,
            allowedRoles: [Roles.ADMIN]
        },
        {
            name: "Roadmaps",
            path: "/roadmaps",
            icon: <RouteRoundedIcon />,
            allowedRoles: [Roles.USERS, Roles.ADMIN, Roles.STUDENT]
        },
        {
            name: "Roadmap Manager",
            path: "/admin/roadmaps",
            icon: <RouteRoundedIcon />,
            allowedRoles: [Roles.ADMIN]
        },
        {
            name: "Template Manager",
            path: "/admin/templates",
            icon: <PaletteIcon />,
            allowedRoles: [Roles.ADMIN]
        },
        {
            name: "Our Client",
            path: "/ourclient",
            icon: <GroupAddIcon />,
            allowedRoles: [Roles.ADMIN]
        },
        {
            name: "News",
            path: "/addNews",
            icon: <NewspaperIcon />,
            allowedRoles: [Roles.ADMIN]
        },
         {
            name: "My Profile",
            path: "/my-profile",
            icon: <AccountCircleOutlinedIcon />,
            allowedRoles: [Roles.USERS, Roles.ADMIN, Roles.STUDENT]
        },
    ];

const Sidebar = ({ mobileOpen, onMobileClose }: SidebarProps) => {
    const navigate = useNavigate();
    const userRole = getUserRole();
    const visibleItems = menuItems.filter((item) => {
        if (!item.allowedRoles) return true;
        return userRole ? item.allowedRoles.includes(userRole) : false;
    });

    const handleLogout = () => {
        clearAuthData();
        navigate("/login", { replace: true });
    };



    const drawerContent = (
        <Box
            sx={{
                width: drawerWidth,
                height: "100dvh",
                minHeight: 0,
                display: "flex",
                flexDirection: "column",
                background: "var(--global-surface)",
                color: "var(--global-text)",
                borderRight: "1px solid rgba(255,255,255,0.88)",
            }}
        >
            <Box
                sx={{
                    background: "rgba(242,246,251,0.88)",
                    borderBottom: "1px solid rgba(148,163,184,.2)",
                    boxShadow: "0 4px 12px rgba(63,83,117,.06)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 20px",
                    minHeight: 72
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                    }}
                >
                    <Box
                        component="img"
                        src="/logo.png"
                        alt="AlgoSaathi"
                        className="app-brand-logo"
                        sx={{ width: 52, height: 52 }}
                    />
                </Box>
            </Box>

            <Box
                sx={{
                    flexGrow: 1,
                    minHeight: 0,
                    overflowY: "auto",
                    py: 1,
                    "&::-webkit-scrollbar": { width: "4px" },
                    "&::-webkit-scrollbar-thumb": { background: "#ccc", borderRadius: "4px" }
                }}
            >
                <List sx={{ px: 1.5 }}>
                    {visibleItems.map((item) => (
                        <ListItemButton
                            key={item.path}
                            component={NavLink}
                            to={item.path}
                            onClick={onMobileClose}
                            sx={{
                                margin: "4px 0",
                                borderRadius: "10px",
                                py: 1,
                                px: 1.5,
                                "&.active": {
                                    background: "var(--theme-gradient)",
                                    color: "#ffffff",
                                    "& .MuiListItemIcon-root": {
                                        color: "#ffffff"
                                    },
                                    "& .MuiListItemText-primary": {
                                        color: "#ffffff",
                                        fontWeight: 700
                                    }
                                },
                                "&.active:hover": {
                                    background: "var(--theme-gradient)",
                                    color: "#ffffff",
                                    "& .MuiListItemIcon-root, & .MuiListItemText-primary": {
                                        color: "#ffffff"
                                    }
                                },
                                "&:hover": {
                                    background: "var(--theme-card-gradient)",
                                    "& .MuiListItemIcon-root": {
                                        color: "var(--theme-accent)"
                                    },
                                    "& .MuiListItemText-primary": {
                                        color: "var(--theme-accent)"
                                    }
                                }
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    color: "var(--theme-accent)",
                                    minWidth: 40
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                sx={{ color: "var(--global-text)" }}
                                primary={item.name}
                            />
                        </ListItemButton>
                    ))}
                </List>
            </Box>

            <Divider sx={{ borderColor: "rgba(0,0,0,0.08)" }} />

            <Box
                sx={{
                    flexShrink: 0,
                    position: "sticky",
                    bottom: 0,
                    zIndex: 1,
                    p: 1.5,
                    pb: "calc(12px + env(safe-area-inset-bottom))",
                    bgcolor: "#fff",
                    boxShadow: "0 -4px 12px rgba(15, 23, 42, 0.06)",
                }}
            >
                <Tooltip title="Sign Out">
                    <Button
                        onClick={handleLogout}
                        startIcon={<LogoutIcon fontSize="small" />}
                        sx={{
                            width: "100%",
                            justifyContent: "flex-start",
                            gap: 1,
                            px: 1.5,
                            py: 1,
                            minHeight: 48,
                            borderRadius: "10px",
                            color: "#d32f2f",
                            "&:hover": { background: "#ffebee" }
                        }}
                    >
                        <Typography variant="body2" sx={{ color: "inherit", fontWeight: 700 }}>
                            Sign Out
                        </Typography>
                    </Button>
                </Tooltip>
            </Box>
        </Box>
    );

    return (
        <>
            <Box
                sx={{
                    width: drawerWidth,
                    height: "100vh",
                    position: "fixed",
                    left: 0,
                    top: 0,
                    zIndex: 1200,
                    display: { xs: "none", md: "block" },
                }}
            >
                {drawerContent}
            </Box>
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={onMobileClose}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: "block", md: "none" },
                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                        boxSizing: "border-box",
                        height: "100dvh",
                        display: "flex",
                    },
                }}
            >
                {drawerContent}
            </Drawer>
        </>
    );
};

export default Sidebar;
