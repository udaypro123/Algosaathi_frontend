import {
    Avatar,
    Box,
    Chip,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WcOutlinedIcon from "@mui/icons-material/WcOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { getUser } from "../../utils/auth";

const getDisplayValue = (value: unknown): string => {
    if (typeof value !== "string" && typeof value !== "number") return "";
    return String(value).trim();
};

const UserAccountProfile = () => {
    const user = getUser();
    const fullName = getDisplayValue(user?.fullName || user?.name) ||
        [getDisplayValue(user?.firstName), getDisplayValue(user?.lastName)].filter(Boolean).join(" ");
    const displayName = fullName || "Your profile";
    const role = getDisplayValue(user?.role);
    const createdAt = getDisplayValue(user?.createdAt || user?.createdOn);
    const formattedCreatedAt = createdAt && !Number.isNaN(Date.parse(createdAt))
        ? new Date(createdAt).toLocaleDateString()
        : createdAt;

    const details = [
        { label: "Email address", value: getDisplayValue(user?.email), icon: <EmailOutlinedIcon /> },
        { label: "Phone number", value: getDisplayValue(user?.phoneNumber || user?.mobileNumber || user?.mobile), icon: <PhoneOutlinedIcon /> },
        { label: "Account type", value: role ? role.charAt(0).toUpperCase() + role.slice(1) : "", icon: <BadgeOutlinedIcon /> },
        { label: "Education", value: getDisplayValue(user?.education || user?.course), icon: <SchoolOutlinedIcon /> },
        { label: "Gender", value: getDisplayValue(user?.gender), icon: <WcOutlinedIcon /> },
        { label: "Member since", value: formattedCreatedAt, icon: <CalendarTodayOutlinedIcon /> },
    ].filter((detail) => detail.value);

    const profileImage = getDisplayValue(user?.profilePicture || user?.profileImage);
    const initial = displayName.charAt(0).toUpperCase();

    return (
        <Box sx={{ width: "100%", minWidth: 0, maxWidth: 1000, mx: "auto", p: { xs: 0, sm: 1 } }}>
            <Stack spacing={2.5}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#10194c", fontSize: { xs: 25, sm: 32 } }}>
                        My Profile
                    </Typography>
                    <Typography sx={{ mt: 0.5, color: "#64748b", fontSize: { xs: 14, sm: 16 } }}>
                        View your account information.
                    </Typography>
                </Box>

                <Paper
                    elevation={0}
                    sx={{
                        width: "100%",
                        minWidth: 0,
                        boxSizing: "border-box",
                        p: { xs: 2.5, sm: 4 },
                        borderRadius: 3,
                        border: "1px solid #e4e9f4",
                        background: "linear-gradient(135deg, #ffffff 0%, #f5f7ff 100%)",
                    }}
                >
                    <Stack
                        sx={{
                            minWidth: 0,
                            flexDirection: { xs: "column", md: "row" },
                            alignItems: { xs: "flex-start", md: "center" },
                            gap: { xs: 2, md: 4 },
                        }}
                    >
                        <Avatar
                            src={profileImage || undefined}
                            alt={displayName}
                            sx={{
                                width: { xs: 72, sm: 88 },
                                height: { xs: 72, sm: 88 },
                                bgcolor: "#15156f",
                                fontSize: 32,
                                fontWeight: 700,
                            }}
                        >
                            {initial}
                        </Avatar>
                        <Box sx={{ minWidth: 0 }}>
                            <Typography variant="h5" sx={{ color: "#151b4e", fontWeight: 800, overflowWrap: "anywhere" }}>
                                {displayName}
                            </Typography>
                            {user?.email && (
                                <Typography sx={{ mt: 0.5, color: "#64748b", overflowWrap: "anywhere" }}>
                                    {getDisplayValue(user.email)}
                                </Typography>
                            )}
                            {role && (
                                <Chip
                                    icon={<AccountCircleOutlinedIcon />}
                                    label={role.charAt(0).toUpperCase() + role.slice(1)}
                                    size="small"
                                    sx={{ mt: 1.25, color: "#15156f", bgcolor: "#e9ebff", fontWeight: 700 }}
                                />
                            )}
                        </Box>
                    </Stack>
                </Paper>

                <Paper
                    elevation={0}
                    sx={{
                        width: "100%",
                        minWidth: 0,
                        boxSizing: "border-box",
                        p: { xs: 2.5, sm: 3.5 },
                        borderRadius: 3,
                        border: "1px solid #e4e9f4",
                        bgcolor: "#fff",
                    }}
                >
                    <Typography variant="h6" sx={{ mb: 2.5, color: "#151b4e", fontWeight: 750 }}>
                        Account details
                    </Typography>
                    {details.length ? (
                        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" }, gap: 1.5 }}>
                            {details.map((detail) => (
                                <Box
                                    key={detail.label}
                                    sx={{
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: 1.5,
                                        minWidth: 0,
                                        p: 2,
                                        borderRadius: 2,
                                        bgcolor: "#f8f9fd",
                                    }}
                                >
                                    <Box sx={{ display: "flex", color: "#25258a", mt: 0.25 }}>{detail.icon}</Box>
                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography sx={{ color: "#64748b", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>
                                            {detail.label}
                                        </Typography>
                                        <Typography sx={{ mt: 0.5, color: "#172047", fontWeight: 600, overflowWrap: "anywhere" }}>
                                            {detail.value}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    ) : (
                        <Typography sx={{ color: "#64748b" }}>
                            Account details are not available.
                        </Typography>
                    )}
                </Paper>
            </Stack>
        </Box>
    );
};

export default UserAccountProfile;
