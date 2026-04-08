// src/components/Contact.jsx
import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Alert,
  Stack,
  Divider,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SendIcon from "@mui/icons-material/Send";

const contactInfo = [
  {
    icon: <PhoneIcon sx={{ fontSize: 18 }} />,
    label: "Phone",
    value: "+1 (305) 497-0420",
  },
  {
    icon: <EmailIcon sx={{ fontSize: 18 }} />,
    label: "Email",
    value: "hello@innovuscleaning.com",
  },
  {
    icon: <LocationOnIcon sx={{ fontSize: 18 }} />,
    label: "Service Area",
    value: "Miami, FL & Surrounding Areas",
  },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!form.message.trim()) newErrors.message = "Message is required";
    else if (form.message.trim().length < 10)
      newErrors.message = "Please provide more detail (min. 10 characters)";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
    setForm(initialForm);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 10, md: 14 },
        background: "#1A1A1A",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle texture overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(13,59,46,0.25) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={{ xs: 6, md: 10 }}>
          {/* Left info column */}
          <Grid item xs={12} md={5}>
            <Typography
              variant="overline"
              sx={{
                color: "#C8A96E",
                letterSpacing: "0.22em",
                display: "block",
                mb: 2,
              }}
            >
              Get in Touch
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2.2rem", md: "3rem" },
                color: "#F5F0E8",
                lineHeight: 1.1,
                mb: 3,
              }}
            >
              Let's Start Your{" "}
              <Box
                component="span"
                sx={{ color: "#C8A96E", fontStyle: "italic" }}
              >
                Clean
              </Box>{" "}
              Journey
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "rgba(245,240,232,0.6)",
                mb: 5,
                fontSize: "0.95rem",
              }}
            >
              Ready for a spotless space? Reach out for a free, no-obligation
              quote. We typically respond within 2 business hours.
            </Typography>

            <Stack spacing={3.5}>
              {contactInfo.map((info, i) => (
                <Box
                  key={i}
                  sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      border: "1px solid rgba(200,169,110,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#C8A96E",
                      flexShrink: 0,
                    }}
                  >
                    {info.icon}
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: "0.68rem",
                        letterSpacing: "0.12em",
                        color: "rgba(245,240,232,0.4)",
                        mb: 0.4,
                      }}
                    >
                      {info.label.toUpperCase()}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#F5F0E8",
                        fontSize: "0.92rem",
                        fontWeight: 300,
                      }}
                    >
                      {info.value}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>

            <Divider sx={{ borderColor: "rgba(245,240,232,0.08)", my: 5 }} />

            <Typography
              sx={{
                fontSize: "0.75rem",
                letterSpacing: "0.12em",
                color: "rgba(245,240,232,0.35)",
              }}
            >
              AVAILABLE MONDAY – SATURDAY · 7AM – 7PM
            </Typography>
          </Grid>

          {/* Right form column */}
          <Grid item xs={12} md={7}>
            <Box
              component="form"
              onSubmit={handleSubmit}
              noValidate
              sx={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                p: { xs: 3, md: 5 },
              }}
            >
              {submitted && (
                <Alert
                  severity="success"
                  sx={{
                    mb: 3,
                    background: "rgba(13,59,46,0.3)",
                    color: "#C8A96E",
                    border: "1px solid rgba(200,169,110,0.3)",
                    "& .MuiAlert-icon": { color: "#C8A96E" },
                  }}
                >
                  Thank you! We'll be in touch within 2 business hours.
                </Alert>
              )}

              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Your Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    error={!!errors.name}
                    helperText={errors.name}
                    variant="outlined"
                    required
                    InputLabelProps={{
                      sx: {
                        color: "rgba(245,240,232,0.5)",
                        fontSize: "0.87rem",
                      },
                    }}
                    InputProps={{
                      sx: {
                        color: "#F5F0E8",
                        "& fieldset": { borderColor: "rgba(255,255,255,0.12)" },
                        "&:hover fieldset": {
                          borderColor: "rgba(200,169,110,0.4)",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#C8A96E !important",
                        },
                      },
                    }}
                    sx={{
                      "& .MuiInputLabel-root.Mui-focused": { color: "#C8A96E" },
                      "& .MuiFormHelperText-root": { color: "#FF8A80" },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    variant="outlined"
                    required
                    InputLabelProps={{
                      sx: {
                        color: "rgba(245,240,232,0.5)",
                        fontSize: "0.87rem",
                      },
                    }}
                    InputProps={{
                      sx: {
                        color: "#F5F0E8",
                        "& fieldset": { borderColor: "rgba(255,255,255,0.12)" },
                        "&:hover fieldset": {
                          borderColor: "rgba(200,169,110,0.4)",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#C8A96E !important",
                        },
                      },
                    }}
                    sx={{
                      "& .MuiInputLabel-root.Mui-focused": { color: "#C8A96E" },
                      "& .MuiFormHelperText-root": { color: "#FF8A80" },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone (optional)"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    variant="outlined"
                    InputLabelProps={{
                      sx: {
                        color: "rgba(245,240,232,0.5)",
                        fontSize: "0.87rem",
                      },
                    }}
                    InputProps={{
                      sx: {
                        color: "#F5F0E8",
                        "& fieldset": { borderColor: "rgba(255,255,255,0.12)" },
                        "&:hover fieldset": {
                          borderColor: "rgba(200,169,110,0.4)",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#C8A96E !important",
                        },
                      },
                    }}
                    sx={{
                      "& .MuiInputLabel-root.Mui-focused": { color: "#C8A96E" },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Service Needed"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    variant="outlined"
                    placeholder="e.g. Deep Clean, Weekly, Office..."
                    InputLabelProps={{
                      sx: {
                        color: "rgba(245,240,232,0.5)",
                        fontSize: "0.87rem",
                      },
                    }}
                    InputProps={{
                      sx: {
                        color: "#F5F0E8",
                        "& fieldset": { borderColor: "rgba(255,255,255,0.12)" },
                        "&:hover fieldset": {
                          borderColor: "rgba(200,169,110,0.4)",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#C8A96E !important",
                        },
                      },
                    }}
                    sx={{
                      "& .MuiInputLabel-root.Mui-focused": { color: "#C8A96E" },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Your Message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    error={!!errors.message}
                    helperText={errors.message}
                    variant="outlined"
                    multiline
                    rows={4}
                    required
                    placeholder="Tell us about your space and what you need..."
                    InputLabelProps={{
                      sx: {
                        color: "rgba(245,240,232,0.5)",
                        fontSize: "0.87rem",
                      },
                    }}
                    InputProps={{
                      sx: {
                        color: "#F5F0E8",
                        alignItems: "flex-start",
                        "& fieldset": { borderColor: "rgba(255,255,255,0.12)" },
                        "&:hover fieldset": {
                          borderColor: "rgba(200,169,110,0.4)",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#C8A96E !important",
                        },
                      },
                    }}
                    sx={{
                      "& .MuiInputLabel-root.Mui-focused": { color: "#C8A96E" },
                      "& .MuiFormHelperText-root": { color: "#FF8A80" },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    endIcon={<SendIcon />}
                    fullWidth
                    sx={{
                      background: "#C8A96E",
                      color: "#0D3B2E",
                      py: 2,
                      fontSize: "0.75rem",
                      "&:hover": {
                        background: "#D9C08F",
                        transform: "translateY(-1px)",
                      },
                    }}
                  >
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
