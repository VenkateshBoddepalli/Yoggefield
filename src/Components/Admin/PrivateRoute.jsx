import React, { useEffect, useState, useRef } from "react";
import { Navigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import toast, { Toaster } from "react-hot-toast";
import "./AdminModal.css";

const PrivateRoute = ({ children }) => {
  const [isVerified, setIsVerified] = useState(null);
  const [open, setOpen] = useState(false);
  const [inputKey, setInputKey] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const inputRef = useRef(null);
  const ADMIN_KEY = import.meta.env.VITE_ADMIN_KEY;

  useEffect(() => {
    const stored = localStorage.getItem("admin_verified");

    if (stored === "true") {
      setIsVerified(true);
    } else {
      setOpen(true);
    }
  }, []);

  // Auto focus
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const handleVerify = () => {
  const trimmedKey = inputKey.trim();
  if (!trimmedKey) {
    toast.error("Please enter admin key");
    return;
  }

  if (trimmedKey === ADMIN_KEY?.trim()) {
    localStorage.setItem("admin_verified", "false"); 
    setIsVerified(true);
    setOpen(false);
    toast.success("Access Granted ");
  } else {
    toast.error("Wrong Admin Key");
  }
};


  // Enter key submit
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleVerify();
    }
  };

  if (isVerified === null && !open) {
    return <h3>Checking access...</h3>;
  }

  if (!isVerified && !open) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Toaster position="top-center" />

      <Dialog open={open} PaperProps={{ className: "glass-dialog" }}>
        <DialogContent className="glass-content">
          <Typography variant="h5" className="title">
            🔐 Admin Access
          </Typography>

          <Typography className="subtitle">
            Enter your secure key
          </Typography>

          <TextField
            fullWidth
            inputRef={inputRef}
            type={showPassword ? "text" : "password"}
            placeholder="Enter Admin Key"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            onKeyDown={handleKeyDown}
            margin="normal"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            fullWidth
            variant="contained"
            onClick={handleVerify}
            className="verify-btn"
          >
            Verify
          </Button>
        </DialogContent>
      </Dialog>

      {isVerified && children}
    </>
  );
};

export default PrivateRoute;
