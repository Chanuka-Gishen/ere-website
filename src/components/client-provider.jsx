"use client";

import useScrollToTop from "@/hooks/use-scroll-to-top";
import MainLayout from "@/layout/main-layout";
import lightTheme from "@/theme/theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

const ClientProvider = ({ children }) => {
  useScrollToTop();

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <MainLayout>{children}</MainLayout>
      </ThemeProvider>
    </LocalizationProvider>
  );
};

export default ClientProvider;
