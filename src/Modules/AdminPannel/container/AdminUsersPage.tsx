import { useEffect, useState } from "react";
import {
    Alert,
    Avatar,
    Box,
    Button,
    InputAdornment,
    Pagination,
    Paper,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import SearchIcon from "@mui/icons-material/Search";
import { isAxiosError } from "axios";
import { getAllUsers, setUserActiveStatus } from "../../Dashboards/api/api";
import Loader from "../../../common/Loader";

interface AdminUser {
    id?: string;
    _id?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    phoneNumber?: string;
    role?: string;
    isActive?: boolean;
    createdAt?: string;
}

const pageSize = 10;

const AdminUsersPage = () => {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [page, setPage] = useState(1);
    const [pageCount, setPageCount] = useState(1);
    const [totalUsers, setTotalUsers] = useState(0);
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [updatingUserId, setUpdatingUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            setPage(1);
            setSearch(searchInput.trim());
        }, 300);

        return () => window.clearTimeout(timeoutId);
    }, [searchInput]);

    useEffect(() => {
        let isMounted = true;

        const fetchUsers = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await getAllUsers({ page, limit: pageSize, search });
                if (!isMounted) return;

                setUsers(response?.data ?? []);
                setTotalUsers(response?.pagination?.count ?? 0);
                setPageCount(Math.max(response?.pagination?.pages ?? 1, 1));
            } catch {
                if (isMounted) {
                    setError("Failed to load users. Please try again.");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchUsers();
        return () => {
            isMounted = false;
        };
    }, [page, search]);

    const handleToggleUserStatus = async (user: AdminUser) => {
        const userId = user.id || user._id;
        if (!userId) {
            setError("Unable to update this user because the account ID is missing.");
            return;
        }

        setUpdatingUserId(userId);
        setError("");

        try {
            const isActive = user.isActive === false;
            await setUserActiveStatus(userId, isActive);
            setUsers((currentUsers) => currentUsers.map((currentUser) => {
                const currentId = currentUser.id || currentUser._id;
                return currentId === userId ? { ...currentUser, isActive } : currentUser;
            }));
            setNotice(isActive ? "User unblocked successfully." : "User blocked successfully.");
        } catch (statusError: unknown) {
            const responseMessage = isAxiosError(statusError)
                ? statusError.response?.data?.message
                : undefined;
            setError(typeof responseMessage === "string"
                ? responseMessage
                : "Failed to update user status. Please try again.");
        } finally {
            setUpdatingUserId(null);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                maxWidth: "95%",
                mx: "auto",
                p: { xs: 2, md: 4 },
                borderRadius: ".5rem",
                border: "1px solid rgba(25,25,158,0.12)",
                background: "#ffffff",
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, md: 3 },
                    mb: 3,
                    borderRadius: 4,
                    color: "var(--global-text)",
                    background: "var(--theme-card-gradient)",
                    border: "1px solid rgba(255,255,255,0.88)",
                    boxShadow: "0 8px 24px rgba(63,83,117,0.09)",
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar sx={{ bgcolor: "rgba(37,99,235,0.08)", color: "var(--theme-accent)", width: 52, height: 52 }}>
                        <PeopleAltIcon />
                    </Avatar>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 900 }}>
                            Users
                        </Typography>
                        <Typography sx={{ color: "var(--global-muted)" }}>
                            View registered user accounts.
                        </Typography>
                    </Box>
                </Box>
            </Paper>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Total Users: <strong>{totalUsers}</strong>
            </Typography>

            <TextField
                fullWidth
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search by name, mobile number, or email"
                aria-label="Search users by name, mobile number, or email"
                sx={{ mb: 2, maxWidth: 600, backgroundColor: "#fff" }}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon color="action" />
                            </InputAdornment>
                        ),
                    },
                }}
            />

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {loading ? (
                <Box sx={{ minHeight: 240, display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <Loader compact />
                </Box>
            ) : !error && users.length === 0 ? (
                <Paper elevation={0} sx={{ p: 5, borderRadius: 4, textAlign: "center" }}>
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>
                        {search ? "No matching users found" : "No Users Found"}
                    </Typography>
                </Paper>
            ) : !error ? (
                <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 3 }}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ background: "#ececff" }}>
                                <TableCell sx={{ fontWeight: 800 }}>Name</TableCell>
                                <TableCell sx={{ fontWeight: 800 }}>Email</TableCell>
                                <TableCell sx={{ fontWeight: 800 }}>Phone</TableCell>
                                <TableCell sx={{ fontWeight: 800 }}>Role</TableCell>
                                <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                                <TableCell sx={{ fontWeight: 800 }}>Joined</TableCell>
                                <TableCell sx={{ fontWeight: 800 }}>Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.map((user, index) => {
                                const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || "Unnamed user";
                                return (
                                    <TableRow key={user.id || user._id || `${user.email}-${index}`} hover>
                                        <TableCell>{name}</TableCell>
                                        <TableCell>{user.email || "—"}</TableCell>
                                        <TableCell>{user.phoneNumber || "—"}</TableCell>
                                        <TableCell sx={{ textTransform: "capitalize" }}>{user.role || "—"}</TableCell>
                                        <TableCell>{user.isActive === false ? "Inactive" : "Active"}</TableCell>
                                        <TableCell>
                                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-IN") : "—"}
                                        </TableCell>
                                        <TableCell>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color={user.isActive === false ? "success" : "error"}
                                                disabled={!user.id && !user._id || updatingUserId === (user.id || user._id)}
                                                onClick={() => void handleToggleUserStatus(user)}
                                            >
                                                {updatingUserId === (user.id || user._id)
                                                    ? "Updating..."
                                                    : user.isActive === false ? "Unblock" : "Block"}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            ) : null}

            {!loading && !error && pageCount > 1 && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                    <Pagination
                        count={pageCount}
                        page={page}
                        onChange={(_, selectedPage) => setPage(selectedPage)}
                        color="primary"
                    />
                </Box>
            )}

            <Snackbar
                open={Boolean(notice)}
                autoHideDuration={4000}
                onClose={() => setNotice("")}
                message={notice}
            />
        </Box>
    );
};

export default AdminUsersPage;
