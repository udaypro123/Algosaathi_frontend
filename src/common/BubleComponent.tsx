import { Box } from '@mui/material'
import { bubbles } from './Bubule'

const BubleComponent = () => {
    return (
        <Box  sx={{
                position: "absolute",
                inset: 0,
                overflow: "hidden",
                pointerEvents: "none",
            }}>
            {/* =====================================================
                WATER BUBBLES
            ====================================================== */}

            {bubbles.map(
                (bubble, index) => (
                    <Box
                        key={index}
                        sx={{
                            position: "absolute",

                            width: bubble.size,
                            height: bubble.size,

                            left: bubble.left,
                            top: bubble.top,
                            borderRadius:  "50%",
                            background:  "radial-gradient(circle at 30% 25%, rgba(56, 189, 248, 0.24), rgba(37, 99, 235, 0.12) 48%, rgba(255,255,255,0.12) 72%)",

                            border:"1px solid rgba(186,230,253,0.32)",

                            // backdropFilter:"blur(5spx)",

                            opacity: 0.28,

                            pointerEvents: "none",

                            zIndex: 0,

                            animation: `
                                bubbleFloat ${bubble.duration}
                                ease-in-out infinite,
                                bubbleGlow 4s ease-in-out infinite
                            `,

                            animationDelay: `${bubble.delay}, ${bubble.delay}`,

                            "@media (max-width: 600px)": {
                                opacity: 0.15,
                                transform:
                                    "scale(0.7)"
                            }
                        }}
                    />
                )
            )}

        </Box>
    )
}

export default BubleComponent