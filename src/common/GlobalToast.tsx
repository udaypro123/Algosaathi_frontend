import {
  Alert,
  type AlertColor,
  Snackbar,
} from "@mui/material";
import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { API_ERROR_EVENT } from "./apiRequestTracker";

interface GlobalToastState {
  message: string;
  severity: AlertColor;
  duration: number;
}

interface GlobalToastContextValue {
  showToast: (
    message: string,
    severity?: AlertColor,
    duration?: number
  ) => void;
}

const GlobalToastContext = createContext<GlobalToastContextValue | null>(null);

export const GlobalToastProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [toast, setToast] = useState<GlobalToastState>({
    message: "",
    severity: "info",
    duration: 5000,
  });
  const [open, setOpen] = useState(false);
  const lastToastRef = useRef<{ message: string; timestamp: number } | null>(null);

  const showToast = useCallback(
    (
      message: string,
      severity: AlertColor = "info",
      duration = 5000
    ) => {
      const now = Date.now();
      if (
        lastToastRef.current?.message === message &&
        now - lastToastRef.current.timestamp < 1000
      ) {
        return;
      }

      lastToastRef.current = { message, timestamp: now };
      setToast({ message, severity, duration });
      setOpen(true);
    },
    []
  );

  React.useEffect(() => {
    const handleApiError = (event: Event) => {
      const message = (event as CustomEvent<string>).detail;
      if (message) showToast(message, "error");
    };

    window.addEventListener(API_ERROR_EVENT, handleApiError);
    return () => window.removeEventListener(API_ERROR_EVENT, handleApiError);
  }, [showToast]);

  const handleClose = useCallback(
    (_event?: React.SyntheticEvent | Event, reason?: string) => {
      if (reason === "clickaway") return;
      setOpen(false);
    },
    []
  );

  const value = useMemo(
    () => ({ showToast }),
    [showToast]
  );

  return (
    <GlobalToastContext.Provider value={value}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={toast.duration}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        sx={{ left: "5px !important", bottom: "5px !important" }}
      >
        <Alert
          onClose={handleClose}
          severity={toast.severity}
          elevation={6}
          variant="filled"
          sx={{ minWidth: 300, borderRadius: 2, boxShadow: 3 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </GlobalToastContext.Provider>
  );
};

export const useGlobalToast = (): GlobalToastContextValue => {
  const context = useContext(GlobalToastContext);
  if (!context) {
    throw new Error(
      "useGlobalToast must be used inside GlobalToastProvider"
    );
  }
  return context;
};
