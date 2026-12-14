import {
  Box,
  Paper,
  Typography,
  Stack,
  Checkbox,
  List,
  ListItemButton,
  ListItemText,
  Slider,
  IconButton,
  Tooltip,
  Collapse,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
// import CoursesCarousel from "../../common/CoursesCarousel";
import Loader from "../../common/Loader";
import { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  getAllCourses,
} from "./api/api";
import type { CourseItem } from "./api/interface";

const Courses = () => {
  const location = useLocation();
  const requestedCourseId = new URLSearchParams(location.search).get("course");
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);
  const [selectedTopics, setSelectedTopics] = useState<Record<string, number>>({});
  const [topicsDrawerOpen, setTopicsDrawerOpen] = useState(true);
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});
  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>({});
  // const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError("");
        const allCourses = await getAllCourses();
        setCourses(allCourses);
        setSelectedCourse(
          requestedCourseId
            ? allCourses.find((course) => course._id === requestedCourseId) ?? null
            : null,
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load courses.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [requestedCourseId]);

  const handleCourseSelect = (course: CourseItem) => {
    setSelectedCourse(course);
  };

  const chapters = useMemo(
    () => selectedCourse?.chapters ?? [],
    [selectedCourse],
  );

  const courseKey = selectedCourse?._id ?? "";

  const progress = useMemo(() => {
    if (!chapters.length) return 0;

    const total = chapters.length;
    const completed = chapters.reduce((count, _, index) => {
      const key = `${courseKey}-${index}`;
      return count + (completedChapters[key] ? 1 : 0);
    }, 0);

    return Math.round((completed / total) * 100);
  }, [completedChapters, chapters, courseKey]);

  const toggleChapterComplete = (chapterIndex: number) => {
    const key = `${courseKey}-${chapterIndex}`;
    setCompletedChapters((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isChapterComplete = (chapterIndex: number) => {
    const key = `${courseKey}-${chapterIndex}`;
    return !!completedChapters[key];
  };

  // const toggleTopicComplete = (chapterIndex: number, topicIndex: number) => {
  //   const key = `${courseKey}-${chapterIndex}-${topicIndex}`;
  //   setCompletedTopics((prev) => ({
  //     ...prev,
  //     [key]: !prev[key],
  //   }));
  // };

  // const isTopicComplete = (chapterIndex: number, topicIndex: number) => {
  //   const key = `${courseKey}-${chapterIndex}-${topicIndex}`;
  //   return !!completedTopics[key];
  // };

  // const carouselCourses = courses.map((c) => ({
  //   title: c.courseName,
  //   image: `https://via.placeholder.com/600x370/000052/2563eb?text=${encodeURIComponent(c.courseName)}`,
  // }));

  return (
    <Box className="containerClass" sx={{ pt: { xs: "96px", md: "112px" } }}>
      <Box className="SubContainerClass" sx={{
        mt: "0 !important",
        margin: "0 auto"
      }} >
        {/* Hero */}

        <Paper
          elevation={4}
          sx={{
            marginTop: -2,
            p: 5,
            textAlign: "center",
            width: "95%",
            margin: "0 auto",
            color: "var(--global-text)",
            background: "var(--theme-card-gradient)",
            border: "1px solid rgba(255,255,255,0.88)",
          }}
        >


          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }} >
            <SchoolIcon sx={{ fontSize: 60 }} /> <span style={{ marginLeft: "1rem", fontSize: 30, fontWeight: "bold" }}>  AlgoSaathi Courses</span>
          </Box>

          <Typography sx={{ mt: 2, opacity: 0.9 }}>
            Premium programming courses are currently under development.
            Our goal is to provide practical, project-based learning
            designed to help developers become job-ready.
          </Typography>

        </Paper>

        {/* Carousel */}

        {/* <CoursesCarousel upcomingCourses={carouselCourses} onCourseSelect={(course) => {
          const found = courses.find((c) => c.courseName === course.title);
          if (found) handleCourseSelect(found);
        }} /> */}

        {/* Features */}

        <Paper
          elevation={2}
          sx={{
            mt: 4,
            p: { xs: 2, md: 4 },
            borderRadius: 3,
            width: "95%",
            margin: "10px auto",
          }}
        >
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 6 }}>
              <Loader compact />
            </Box>
          ) : error ? (
            <Typography sx={{ color: "error.main", textAlign: "center", py: 4 }}>
              {error}
            </Typography>
          ) : (
            <>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                  Choose a course to start learning
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                  Select a course to view its learning content.
                </Typography>
                {courses.length ? (
                  <Stack spacing={1.5} sx={{ alignItems: "flex-start" }}>
                    {courses.map((course) => (
                      <Paper
                        key={course._id}
                        variant="outlined"
                        sx={{
                          p: 2,
                          width: "fit-content",
                          maxWidth: "100%",
                          borderRadius: 2,
                          cursor: "pointer",
                          border: "1px solid",
                          borderColor: selectedCourse?._id === course._id ? "primary.main" : "divider",
                          bgcolor: selectedCourse?._id === course._id ? "primary.main" : "background.paper",
                          color: selectedCourse?._id === course._id ? "#fff" : "text.primary",
                          "&:hover": {
                            borderColor: "primary.main",
                            bgcolor: "primary.main",
                            color: "var(--global-text)",
                            "& .course-chapter-count, & .course-access-icon": {
                              color: "rgba(255,255,255,0.9)",
                            },
                          },
                        }}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleCourseSelect(course)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            handleCourseSelect(course);
                          }
                        }}
                      >
                        <Stack
                          direction="row"
                          sx={{ justifyContent: "space-between", alignItems: "center" }}
                        >
                          <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                              {course.courseName}
                            </Typography>
                            <Typography
                              className="course-chapter-count"
                              variant="caption"
                              sx={{
                                color: selectedCourse?._id === course._id
                                  ? "rgba(255,255,255,0.9)"
                                  : "text.secondary",
                              }}
                            >
                              {course.chapters.length} chapters
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    ))}
                  </Stack>
                ) : (
                  <Typography sx={{ color: "text.secondary" }}>
                    No courses are available yet.
                  </Typography>
                )}
              </Box>

              {selectedCourse && (
                <Box>
                  <Box sx={{ mt: 4, mb: 3 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                      {selectedCourse.courseName} Progress
                    </Typography>
                    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                      <Slider
                        value={progress}
                        sx={{ flex: 1 }}
                        valueLabelFormat={(value) => `${value}%`}
                        valueLabelDisplay="auto"
                      />
                      <Typography variant="body2" sx={{ minWidth: 40, textAlign: "right" }}>
                        {progress}%
                      </Typography>
                    </Stack>
                  </Box>

                  <Box>
                      {chapters.length === 0 ? (
                        <Typography sx={{ color: "text.secondary" }}>
                          No chapters available for this course.
                        </Typography>
                      ) : (
                        <Box
                          sx={{
                            maxHeight: { xs: "65vh", md: "70vh" },
                            overflowY: "auto",
                            pr: { xs: 0, md: 1 },
                            overscrollBehavior: "contain",
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                            "&::-webkit-scrollbar": {
                              display: "none",
                            },
                          }}
                        >
                          <Stack spacing={1.5}>
                            {chapters.map((chapter, index) => {
                              const complete = isChapterComplete(index);
                              const chapterKey = `${courseKey}-${index}`;
                              const isChapterCollapsed = collapsedChapters[chapterKey] ?? false;
                              const topicSelectionKey = `${courseKey}-${index}`;
                              const selectedTopicIndex = selectedTopics[topicSelectionKey] ?? 0;

                              return (
                                <Box
                                  key={chapter.title}
                                  sx={{
                                    display: "flex",
                                    gap: 1,
                                    alignItems: "flex-start",
                                    border: "1px solid",
                                    borderColor: complete ? "#16a34a" : "divider",
                                    borderRadius: "12px",
                                    bgcolor: complete ? "rgba(22, 163, 74, 0.04)" : "background.paper",
                                  }}
                                >
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      pt: 2,
                                      pl: 1,
                                    }}
                                  >
                                    <Checkbox
                                      size="small"
                                      checked={complete}
                                      onChange={() => toggleChapterComplete(index)}
                                      icon={<RadioButtonUncheckedIcon fontSize="small" />}
                                      checkedIcon={<CheckCircleIcon fontSize="small" />}
                                      sx={{ p: 0.5, mt: 0 }}
                                    />
                                  </Box>

                                  <Box
                                    sx={{
                                      flex: 1,
                                      minWidth: 0,
                                      p: { xs: 1.5, md: 2 },
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        gap: 1,
                                        mb: isChapterCollapsed ? 0 : 2,
                                      }}
                                    >
                                      <Typography
                                        variant="subtitle1"
                                        sx={{ fontWeight: 700, color: "text.primary", lineHeight: 1.4 }}
                                      >
                                        {chapter.title}
                                      </Typography>
                                      <Tooltip title={isChapterCollapsed ? "Expand chapter" : "Collapse chapter"}>
                                        <IconButton
                                          size="small"
                                          aria-label={isChapterCollapsed ? `Expand ${chapter.title}` : `Collapse ${chapter.title}`}
                                          aria-expanded={!isChapterCollapsed}
                                          onClick={() =>
                                            setCollapsedChapters((previous) => ({
                                              ...previous,
                                              [chapterKey]: !isChapterCollapsed,
                                            }))
                                          }
                                          sx={{
                                            border: "1px solid",
                                            borderColor: "divider",
                                            borderRadius: 1.5,
                                          }}
                                        >
                                          <ExpandMoreIcon
                                            sx={{
                                              transform: isChapterCollapsed ? "rotate(0deg)" : "rotate(180deg)",
                                              transition: "transform 180ms ease",
                                            }}
                                          />
                                        </IconButton>
                                      </Tooltip>
                                    </Box>
                                    <Collapse in={!isChapterCollapsed} timeout="auto" unmountOnExit>
                                      <Typography
                                        variant="body2"
                                        sx={{
                                          color: "#334155",
                                          fontSize: "0.95rem",
                                          lineHeight: 1.65,
                                          mb: 2,
                                        }}
                                      >
                                        {chapter.description}
                                      </Typography>
                                      <Stack
                                        direction="row"
                                        spacing={2}
                                        sx={{
                                          alignItems: "flex-start",
                                          display: "grid",
                                          gridTemplateColumns: {
                                            xs: "minmax(0, 1fr)",
                                            md: topicsDrawerOpen ? "240px minmax(0, 1fr)" : "40px minmax(0, 1fr)",
                                          },
                                        }}
                                      >
                                        <Box sx={{ minWidth: 0, width: topicsDrawerOpen ? "100%" : 40 }}>
                                          <Box
                                            sx={{
                                              display: "flex",
                                              alignItems: "center",
                                              justifyContent: topicsDrawerOpen ? "space-between" : "center",
                                              mb: topicsDrawerOpen ? 1 : 0,
                                            }}
                                          >
                                            {topicsDrawerOpen && (
                                              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "text.secondary" }}>
                                                Topics
                                              </Typography>
                                            )}
                                            <Tooltip title={topicsDrawerOpen ? "Hide topics" : "Show topics"}>
                                              <IconButton
                                                size="small"
                                                aria-label={topicsDrawerOpen ? "Hide topics" : "Show topics"}
                                                onClick={() => setTopicsDrawerOpen((open) => !open)}
                                                sx={{
                                                  border: "1px solid",
                                                  borderColor: "divider",
                                                  borderRadius: 1.5,
                                                }}
                                              >
                                                {topicsDrawerOpen ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                                              </IconButton>
                                            </Tooltip>
                                          </Box>
                                          {topicsDrawerOpen && (
                                            <List
                                              disablePadding
                                              sx={{
                                                border: "1px solid",
                                                borderColor: "divider",
                                                borderRadius: 2.5,
                                                overflow: "hidden",
                                                bgcolor: "background.paper",
                                              }}
                                            >
                                              {chapter.topics.map((topic, topicIndex) => (
                                                <ListItemButton
                                                  key={topic._id ?? `${topic.title}-${topicIndex}`}
                                                  selected={selectedTopicIndex === topicIndex}
                                                  onClick={() =>
                                                    setSelectedTopics((previous) => ({
                                                      ...previous,
                                                      [topicSelectionKey]: topicIndex,
                                                    }))
                                                  }
                                                  sx={{
                                                    py: 1.25,
                                                    borderBottom: topicIndex < chapter.topics.length - 1 ? "1px solid" : "none",
                                                    borderColor: "divider",
                                                    "&.Mui-selected": {
                                                      bgcolor: "rgba(25, 118, 210, 0.1)",
                                                      color: "primary.contrastText",
                                                      borderLeft: "3px solid",
                                                      borderLeftColor: "primary.main",
                                                    },
                                                    "&.Mui-selected:hover": {
                                                      bgcolor: "rgba(25, 118, 210, 0.16)",
                                                    },
                                                  }}
                                                >
                                                  <ListItemText
                                                    primary={
                                                      <Typography
                                                        component="span"
                                                        variant="body2"
                                                        sx={{
                                                          color: selectedTopicIndex === topicIndex ? "primary.dark" : "text.primary",
                                                          fontWeight: selectedTopicIndex === topicIndex ? 700 : 500,
                                                          lineHeight: 1.45,
                                                        }}
                                                      >
                                                        {topic.title}
                                                      </Typography>
                                                    }
                                                  />
                                                </ListItemButton>
                                              ))}
                                            </List>
                                          )}
                                        </Box>
                                        <Box sx={{ minWidth: 0, width: "100%" }}>
                                        {chapter.topics.map((topic, topicIndex) => {
                                          if (topicIndex !== selectedTopicIndex) return null;

                                          const topicComplete = undefined;

                                          return (
                                            <Box key={topicIndex} sx={{ mb: 1.5 }}>
                                              <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start", mb: 1 }}>
                                                <Box sx={{ flex: 1 }}>
                                                  <Typography
                                                    variant="h6"
                                                    sx={{
                                                      fontWeight: 700,
                                                      color: "#fff",
                                                      lineHeight: 1.4,
                                                      px: 1.75,
                                                      py: 1,
                                                      borderRadius: 1.5,
                                                      background: "rgba(37,99,235,0.07)",
                                                      border: "1px solid rgba(37,99,235,0.12)",
                                                      display: "block",
                                                      mb: 1.5,
                                                    }}
                                                  >
                                                    {topic.title}
                                                  </Typography>

                                                  <Box sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 2, bgcolor: "rgba(248, 250, 252, 0.8)", border: "1px solid", borderColor: "divider" }}>
                                                    {topic.contentBlocks.map((block, blockIndex) => {
                                                      if (block.type === "text") {
                                                        const isHtml = block.format === "html";

                                                        if (isHtml) {
                                                          return (
                                                            <Box
                                                              key={blockIndex}
                                                              sx={{
                                                                textDecoration: topicComplete ? "line-through" : "none",
                                                                lineHeight: 1.8,
                                                                minHeight: 40,
                                                                mb: 1.5,
                                                                p: 1,
                                                                borderRadius: 1,
                                                                whiteSpace: "pre-wrap",
                                                                fontFamily: "inherit",
                                                                fontSize: "1rem",
                                                                color: "text.primary",
                                                                "& mark": {
                                                                  backgroundColor: "#fef08a",
                                                                  color: "#713f12",
                                                                  padding: "2px 4px",
                                                                  borderRadius: 1,
                                                                },
                                                              }}
                                                              dangerouslySetInnerHTML={{ __html: block.content }}
                                                            />
                                                          );
                                                        }

                                                        const blockStyle: React.CSSProperties = {
                                                          textDecoration: topicComplete ? "line-through" : "none",
                                                          lineHeight: 1.75,
                                                          marginBottom: 12,
                                                          padding: 8,
                                                          borderRadius: 4,
                                                          whiteSpace: "pre-wrap",
                                                          fontFamily: "inherit",
                                                          fontSize: "1rem",
                                                          color: "#334155",
                                                        };

                                                        if (block.textColor) {
                                                          blockStyle.color = block.textColor;
                                                        }

                                                        if (block.backgroundColor) {
                                                          blockStyle.backgroundColor = block.backgroundColor;
                                                        }

                                                        if (block.fontSize) {
                                                          blockStyle.fontSize = block.fontSize;
                                                        }

                                                        return (
                                                          <Typography
                                                            key={blockIndex}
                                                            variant="body2"
                                                            sx={blockStyle}
                                                          >
                                                            {block.content}
                                                          </Typography>
                                                        );
                                                      }

                                                      if (block.type === "image" && block.url) {
                                                        return (
                                                          <Box key={blockIndex} sx={{ mb: 1.5 }}>
                                                            <Box
                                                              component="img"
                                                              src={block.url}
                                                              alt={block.alt || "Topic image"}
                                                              sx={{
                                                                width: "100%",
                                                                maxHeight: 420,
                                                                objectFit: "contain",
                                                                borderRadius: 2,
                                                                border: "1px solid",
                                                                borderColor: "divider",
                                                                bgcolor: "background.default",
                                                              }}
                                                            />
                                                            {block.caption ? (
                                                              <Typography
                                                                variant="caption"
                                                                sx={{
                                                                  color: "text.secondary",
                                                                  display: "block",
                                                                  textAlign: "center",
                                                                  mt: 0.75,
                                                                  fontStyle: "italic",
                                                                }}
                                                              >
                                                                {block.caption}
                                                              </Typography>
                                                            ) : null}
                                                          </Box>
                                                        );
                                                      }

                                                      return null;
                                                    })}
                                                  </Box>

                                                  {topic.interviewQuestions?.length ? (
                                                    <Box sx={{ mt: 1.5 }}>
                                                      <Typography variant="caption" sx={{
                                                        fontWeight: 700, color: "text.secondary", display: "block", mb: 0.5, fontSize: {
                                                          md: 16,
                                                          xs: 13,
                                                          lg: 20,
                                                        }
                                                      }}>
                                                        Interview Questions:
                                                      </Typography>
                                                      <Stack component="ul" spacing={0.5} sx={{ pl: 1.5, m: 0 }}>
                                                        {topic.interviewQuestions.map((question, qIndex) => (
                                                          <Typography
                                                            key={qIndex}
                                                            component="li"
                                                            variant="body2"
                                                            sx={{
                                                              color: "text.primary", fontSize: {
                                                                md: 14,
                                                                xs: 12,
                                                                lg: 16,
                                                              }
                                                            }}
                                                          >
                                                            {question}
                                                          </Typography>
                                                        ))}
                                                      </Stack>
                                                    </Box>
                                                  ) : null}
                                                </Box>
                                              </Box>
                                            </Box>
                                          );
                                        })}
                                        </Box>
                                      </Stack>
                                    </Collapse>
                                  </Box>
                                </Box>
                              );
                            })}
                          </Stack>
                        </Box>
                      )}
                  </Box>
                </Box>
              )}

            </>
          )}
        </Paper>

        {/* =================================================
                ADMIN FOOTER
            ================================================= */}

        <Box
          sx={{
            py: 4,

            textAlign: "center",

          }}
        >

          {/* <Typography
            color="text.secondary"
            variant="body2"
          >
            AlgoSaathi Administration Panel
          </Typography> */}
          <Typography className="footer-tagline">
            Learn. Communicate. Build. Grow.
          </Typography>


          <Typography
            color="text.secondary"
            variant="caption"
          >
            © {new Date().getFullYear()} AlgoSaathi
          </Typography>

        </Box>
      </Box>
    </Box>
  );
};

export default Courses;
