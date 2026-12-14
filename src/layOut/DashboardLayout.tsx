import {
    Box,
    AppBar,
    Toolbar,
    IconButton,
    Avatar,
    Tooltip,
    Typography,
    Badge,
    Divider,
    Menu,
    MenuItem,
    Button
} from "@mui/material";

import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

import Sidebar from "../common/SideDrawer";
import { getUser } from "../utils/auth";
import MenuIcon from "@mui/icons-material/Menu";


const drawerWidth = 260;
const navbarHeight = 72;

export type DashboardNotification = {
    id: number;
    title: string;
    description: string;
    time: string;
    type: string;
    unread: boolean;
};

export type DashboardOutletContext = {
    notifications: DashboardNotification[];
    markNotificationRead: (notificationId: number) => void;
    markAllNotificationsRead: () => void;
};

const defaultNotifications: DashboardNotification[] = [
    {
        id: 1,
        title: "New announcement posted",
        description: "AlgoSaathi Admin shared a new announcement.",
        time: "10 min ago",
        type: "announcement",
        unread: true,
    },
    {
        id: 2,
        title: "Community update",
        description: "There is a new update from the community team.",
        time: "1 hour ago",
        type: "community",
        unread: true,
    },
    {
        id: 3,
        title: "Complaint status updated",
        description: "Your complaint has received a new update.",
        time: "3 hours ago",
        type: "complaint",
        unread: false,
    },
    {
        id: 4,
        title: "New resources available",
        description: "New resources have been added to the platform.",
        time: "Yesterday",
        type: "resource",
        unread: false,
    },
];

const isDashboardNotification = (value: unknown): value is DashboardNotification => {
    if (!value || typeof value !== "object") {
        return false;
    }

    const notification = value as Record<string, unknown>;
    return (
        typeof notification.id === "number" &&
        typeof notification.title === "string" &&
        typeof notification.description === "string" &&
        typeof notification.time === "string" &&
        typeof notification.type === "string" &&
        typeof notification.unread === "boolean"
    );
};

const loadNotifications = (storageKey: string): DashboardNotification[] => {
    const savedNotifications = localStorage.getItem(storageKey);
    if (!savedNotifications) {
        return defaultNotifications;
    }

    try {
        const parsed: unknown = JSON.parse(savedNotifications);
        if (Array.isArray(parsed) && parsed.every(isDashboardNotification)) {
            return parsed;
        }
        console.error("Stored notifications have an invalid format.");
    } catch (error) {
        console.error("Unable to read stored notifications.", error);
    }

    return defaultNotifications;
};

const DashboardLayout = () => {
    const user = getUser();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const notificationStorageKey = `algosaathi-notifications:${user?.email ?? user?.id ?? "default"}`;
    const [notifications, setNotifications] = useState<DashboardNotification[]>(
        () => loadNotifications(notificationStorageKey)
    );
    const [notificationsAnchor, setNotificationsAnchor] = useState<HTMLElement | null>(null);

    useEffect(() => {
        localStorage.setItem(notificationStorageKey, JSON.stringify(notifications));
    }, [notificationStorageKey, notifications]);

    const markNotificationRead = (notificationId: number) => {
        setNotifications((current) =>
            current.map((notification) =>
                notification.id === notificationId
                    ? { ...notification, unread: false }
                    : notification
            )
        );
    };

    const markAllNotificationsRead = () => {
        setNotifications((current) =>
            current.map((notification) => ({ ...notification, unread: false }))
        );
    };

    const unreadNotificationCount = notifications.filter(
        (notification) => notification.unread
    ).length;

    // const handleLogout = () => {
    //     clearAuthData();
    //     navigate("/login", { replace: true });
    // };

    const userName = user?.name || user?.fullName || "User";
    const userInitial = userName.charAt(0).toUpperCase();

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", background: "var(--global-canvas)" }}>

            <Sidebar
                mobileOpen={mobileMenuOpen}
                onMobileClose={() => setMobileMenuOpen(false)}
            />

            <Box
                sx={{
                    flexGrow: 1,
                    minWidth: 0,
                    marginLeft: { xs: 0, md: `${drawerWidth}px` },
                    display: "flex",
                    flexDirection: "column"
                }}
            >
                <AppBar
                    position="sticky"
                    elevation={0}
                    sx={{
                        height: navbarHeight,
                        background: "#f8fafc",
                        backgroundImage: "none",
                        color: "var(--global-text)",
                        boxShadow: "0 4px 14px rgba(63,83,117,.08)",
                        borderBottom: "1px solid rgba(95,119,157,0.16)",
                        zIndex: 1100
                    }}
                >
                    <Toolbar
                        sx={{
                            justifyContent: "flex-end",
                            height: "100%",
                            px: { xs: 2, md: 4 },
                            gap: 2
                        }}
                    >
                        <IconButton
                            aria-label="Open navigation menu"
                            onClick={() => setMobileMenuOpen(true)}
                            sx={{ display: { xs: "inline-flex", md: "none" }, color: "var(--theme-accent)", mr: "auto" }}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <Tooltip title="Notifications">
                                <IconButton
                                    aria-label={`${unreadNotificationCount} unread notifications`}
                                    aria-controls={notificationsAnchor ? "dashboard-notifications-menu" : undefined}
                                    aria-haspopup="true"
                                    onClick={(event) => setNotificationsAnchor(event.currentTarget)}
                                    sx={{ color: "var(--theme-accent)" }}
                                >
                                    <Badge badgeContent={unreadNotificationCount} color="error" overlap="circular">
                                        <NotificationsNoneIcon />
                                    </Badge>
                                </IconButton>
                            </Tooltip>

                            <Divider orientation="vertical" flexItem sx={{ mx: 1, borderColor: "rgba(95,119,157,0.2)" }} />

                            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer" }}>
                                <Box sx={{ textAlign: "right", display: { xs: "none", sm: "block" } }}>
                                    <Typography variant="body2" sx={{ color: "rgba(0, 7, 128, 0.7)", fontSize: "0.75rem" }}>
                                        Welcome Back
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: "var(--theme-accent)", fontWeight: 600, fontSize: "0.875rem", lineHeight: 1.2 }}>
                                        {userName}
                                    </Typography>
                                </Box>
                                <Avatar
                                    sx={{
                                        width: 40,
                                        height: 40,
                                        background: "rgba(185, 179, 228, 0.2)",
                                        color: "#07078d",
                                        fontWeight: 600,
                                        fontSize: "1rem"
                                    }}
                                >
                                    {userInitial}
                                </Avatar>
                            </Box>

                            {/* <Tooltip title="Logout">
                                <IconButton
                                    onClick={handleLogout}
                                    sx={{ color: "#fff" }}
                                >
                                    <LogoutIcon />
                                </IconButton>
                            </Tooltip> */}
                        </Box>
                    </Toolbar>
                </AppBar>

                <Menu
                    id="dashboard-notifications-menu"
                    anchorEl={notificationsAnchor}
                    open={Boolean(notificationsAnchor)}
                    onClose={() => setNotificationsAnchor(null)}
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                    slotProps={{ paper: { sx: { width: 360, maxWidth: "calc(100vw - 24px)", p: 1 } } }}
                >
                    <Box sx={{ px: 1.5, py: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            Notifications
                        </Typography>
                        <Button
                            size="small"
                            onClick={markAllNotificationsRead}
                            disabled={unreadNotificationCount === 0}
                        >
                            Mark all read
                        </Button>
                    </Box>
                    <Divider />
                    {notifications.length === 0 ? (
                        <Typography sx={{ px: 2, py: 3, color: "var(--global-muted)" }}>
                            You are all caught up.
                        </Typography>
                    ) : (
                        notifications.map((notification) => (
                            <MenuItem
                                key={notification.id}
                                onClick={() => markNotificationRead(notification.id)}
                                sx={{ alignItems: "flex-start", whiteSpace: "normal", gap: 1.25, py: 1.25 }}
                            >
                                <Box
                                    aria-hidden="true"
                                    sx={{
                                        width: 8,
                                        height: 8,
                                        mt: 0.8,
                                        borderRadius: "50%",
                                        flex: "0 0 auto",
                                        bgcolor: notification.unread ? "var(--theme-accent)" : "transparent",
                                    }}
                                />
                                <Box>
                                    <Typography variant="body2" sx={{ fontWeight: notification.unread ? 600 : 400 }}>
                                        {notification.title}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: "var(--global-muted)" }}>
                                        {notification.description}
                                    </Typography>
                                    <Typography component="span" variant="caption" sx={{ display: "block", color: "var(--global-muted)", mt: 0.5 }}>
                                        {notification.time}
                                    </Typography>
                                </Box>
                            </MenuItem>
                        ))
                    )}
                </Menu>

                <Box
                    component="main"
                    sx={{
                        position: "relative",
                        flexGrow: 1,
                        minWidth: 0,
                        p: { xs: 2, md: 3 },
                        background: "transparent",
                        minHeight: `calc(100vh - ${navbarHeight}px)`
                    }}
                >
                    <Outlet
                        context={{
                            notifications,
                            markNotificationRead,
                            markAllNotificationsRead,
                        } satisfies DashboardOutletContext}
                    />
                </Box>
            </Box>
        </Box>
    );
};

export default DashboardLayout;
