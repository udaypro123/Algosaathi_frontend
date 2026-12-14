import { Box } from "@mui/material";
import { motion } from "framer-motion";

const rowCount = 11;
const rowGap = 8;
const amplitude = 20;
const center = 48;

const rows = Array.from({ length: rowCount }, (_, index) => {
    const phase = index * 0.62;
    const offset = Math.sin(phase) * amplitude;
    const left = center + offset;
    const right = center - offset;

    return {
        index,
        top: index * rowGap,
        left,
        right,
        connectorLeft: Math.min(left, right),
        connectorWidth: Math.max(Math.abs(right - left), 8),
        delay: index * 0.08,
    };
});

const Loader = ({ compact = false }: { compact?: boolean }) => (
    <Box
        role="status"
        aria-label="Loading"
        sx={{
            width: "100%",
            minHeight: compact ? 160 : "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            boxSizing: "border-box",
        }}
    >
        <Box
            aria-hidden="true"
            sx={{
                position: "relative",
                width: 96,
                height: rowCount * rowGap,
            }}
        >
            {rows.map((row) => (
                <Box key={row.index}>
                    <motion.div
                        animate={{ opacity: [0.35, 0.9, 0.35] }}
                        transition={{
                            duration: 1.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: row.delay,
                        }}
                        style={{
                            position: "absolute",
                            top: row.top + 3,
                            left: `${row.left}%`,
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "linear-gradient(135deg, #72a1ff, #243be8)",
                            boxShadow: "0 0 10px rgba(47, 75, 255, 0.45)",
                        }}
                    />
                    <motion.div
                        animate={{ opacity: [0.9, 0.35, 0.9] }}
                        transition={{
                            duration: 1.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: row.delay,
                        }}
                        style={{
                            position: "absolute",
                            top: row.top + 3,
                            left: `${row.right}%`,
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "linear-gradient(135deg, #59c7ff, #3156f4)",
                            boxShadow: "0 0 10px rgba(47, 75, 255, 0.35)",
                        }}
                    />
                    <Box
                        sx={{
                            position: "absolute",
                            top: row.top + 6,
                            left: `${row.connectorLeft}%`,
                            width: `${row.connectorWidth}%`,
                            height: 2,
                            borderRadius: 2,
                            background: "linear-gradient(90deg, #5473ff, #56c5ff)",
                            opacity: 0.55,
                        }}
                    />
                </Box>
            ))}
        </Box>
        <Box
            sx={{
                color: "#3549c5",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 2.5,
                textTransform: "uppercase",
            }}
        >
            AlgoSaathi
        </Box>
    </Box>
);

export default Loader;
