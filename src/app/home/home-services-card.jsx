import { fadeInUp } from "@/utils/animations";
import { ArrowForward } from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import Link from "next/link";

export const HomeServicesCard = ({ service, index }) => (
  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={service.id}>
    <Box
      component={motion.div}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      sx={{ height: "100%" }}
    >
      <Card
        sx={{
          height: "100%",
          width: "100%",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: 6,
          },
        }}
      >
        <CardContent sx={{ p: 3, textAlign: "center" }}>
          <Box
            sx={{
              width: 70,
              height: 70,
              borderRadius: "50%",
              bgcolor: `${service.color}15`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
              color: service.color,
            }}
          >
            {service.icon}
          </Box>
          <Typography variant="h5" gutterBottom fontWeight={600}>
            {service.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {service.description}
          </Typography>
          <Button
            component={Link}
            href={service.href}
            endIcon={<ArrowForward />}
            sx={{ color: service.color }}
          >
            Learn More
          </Button>
        </CardContent>
      </Card>
    </Box>
  </Grid>
);
