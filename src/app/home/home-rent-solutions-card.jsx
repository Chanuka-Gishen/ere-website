import { zoomIn } from "@/utils/animations";
import { CheckCircle } from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";

export const HomeRentSolutionsCard = ({ option, index }) => (
  <Grid size={{ xs: 12, md: 4 }} key={option.type}>
    <Box
      component={motion.div}
      variants={zoomIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <Card
        sx={{
          height: "100%",
          textAlign: "center",
          position: "relative",
        }}
      >
        {index === 1 && (
          <Chip
            label="Most Popular"
            color="warning"
            size="small"
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
            }}
          />
        )}
        <CardContent sx={{ p: 3 }}>
          <Avatar
            sx={{
              width: 80,
              height: 80,
              bgcolor: `${option.color}15`,
              color: option.color,
              mx: "auto",
              mb: 2,
            }}
          >
            {option.icon}
          </Avatar>
          <Typography variant="h5" gutterBottom fontWeight={600}>
            {option.type}
          </Typography>
          <Stack spacing={1} sx={{ mb: 3 }}>
            {option.features.map((feature) => (
              <Box
                key={feature}
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <CheckCircle sx={{ fontSize: 16, color: "#10B981" }} />
                <Typography variant="body2">{feature}</Typography>
              </Box>
            ))}
          </Stack>
          <Button
            variant="outlined"
            href="/rental"
            fullWidth
            sx={{ borderRadius: 40 }}
          >
            Rent Now
          </Button>
        </CardContent>
      </Card>
    </Box>
  </Grid>
);
