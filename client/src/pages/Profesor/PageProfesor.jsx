import React from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  Grid,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListSubheader,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Skeleton,
  useTheme,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import BookIcon from "@mui/icons-material/Book";
import useAuthStore from "../../store/useAuthStore";
import { useGetProfesor } from "../../hooks/useProfesor";
import { useGetCourseByProfesorId } from "../../hooks/useCourse.js";

function PageProfesor() {
  const theme = useTheme();
  const { user} = useAuthStore();
  const { data: profesor, isLoading } = useGetProfesor(user.id);
  const { data: cursos, isLoading: loadingCursos} = useGetCourseByProfesorId(user.id);

  

  const loadingUsers = false;

  if (isLoading) {
    return (
      <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 1200, mx: "auto" }}>
        <Skeleton variant="rectangular" width="100%" height={200} sx={{ mb: 3, borderRadius: 2 }} />
        <Skeleton variant="rectangular" width="100%" height={300} sx={{ borderRadius: 2 }} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 1200, mx: "auto" }}>
      {/* Sección de perfil */}
      <Paper
        elevation={3}
        sx={{
          p: { xs: 2, sm: 4 },
          mb: 4,
          borderRadius: 3,
          background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.background.paper} 50%)`,
          position: "relative",
          overflow: "hidden",
          "&:before": {
            content: '""',
            position: "absolute",
            top: 0,
            right: 0,
            width: "30%",
            height: "100%",
            background: theme.palette.primary.main,
            opacity: 0.1,
            clipPath: "polygon(100% 0, 0% 100%, 100% 100%)",
          },
        }}
      >
        
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} sm={3} sx={{ textAlign: "center" }}>
            <Avatar
              src={user.foto_url || ""}
              alt={user.nombre}
              sx={{
                width: 120,
                height: 120,
                mx: "auto",
                mb: 2,
                border: `3px solid ${theme.palette.primary.main}`,
                boxShadow: theme.shadows[4],
              }}
            >
              {user.nombre?.[0]}
            </Avatar>
            <Chip
              icon={<SchoolIcon />}
              label="Profesor"
              color="primary"
              sx={{
                mt: 1,
                px: 2,
                py: 1,
                fontWeight: 600,
                fontSize: "0.9rem",
              }}
            />
          </Grid>
          <Grid item xs={12} sm={9}>
            <Typography
              variant="h4"
              fontWeight={700}
              gutterBottom
              sx={{
                color: theme.palette.primary.dark,
                textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
              }}
            >
              {user.nombre}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <EmailIcon color="primary" />
                <Typography variant="body1" color="text.secondary">
                  <b>Email:</b> {user.email}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <PhoneIcon color="primary" />
                <Typography variant="body1" color="text.secondary">
                  <b>Teléfono:</b> {user.telefono || "No registrado"}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <WorkIcon color="primary" />
                <Typography variant="body1" color="text.secondary">
                  <b>Especialidad:</b> {profesor?.especialidad || "No registrada"}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <SchoolIcon color="primary" />
                <Typography variant="body1" color="text.secondary">
                  <b>Título académico:</b> {profesor?.titulo_academico || "No registrado"}
                </Typography>
              </Box>
            </Box>

            {profesor?.experiencia && (
              <Paper
                elevation={0}
                sx={{
                  mt: 3,
                  p: 2,
                  backgroundColor: theme.palette.grey[100],
                  borderRadius: 2,
                  borderLeft: `4px solid ${theme.palette.primary.main}`,
                }}
              >
                <Typography variant="subtitle2" fontWeight={600} color="text.primary" gutterBottom>
                  Experiencia Profesional
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {profesor.experiencia}
                </Typography>
              </Paper>
            )}
          </Grid>
        </Grid>
      </Paper>

      {/* Sección de cursos */}
      <Paper
        elevation={2}
        sx={{
          p: { xs: 2, sm: 3 },
          mb: 3,
          borderRadius: 3,
          borderTop: `4px solid ${theme.palette.secondary.main}`,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <BookIcon color="secondary" fontSize="medium" />
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Cursos Asignados
          </Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />
        {loadingCursos ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {[1, 2, 3].map((item) => (
              <Skeleton key={item} variant="rectangular" height={60} sx={{ borderRadius: 1 }} />
            ))}
            
          </Box>
          
        ) : cursos?.length > 0 ? (
          <List
            sx={{
              width: "100%",
              bgcolor: "background.paper",
              px: 0,
            }}
            subheader={
              <ListSubheader
                component="div"
                sx={{
                  bgcolor: "transparent",
                  px: 0,
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: theme.palette.text.secondary,
                }}
              >
                Tus cursos y pensum académico
              </ListSubheader>
            }
          >
            
            
            {cursos?.map((curso) => (
              <Accordion
                key={curso.id}
                sx={{
                  mb: 2,
                  borderRadius: "8px !important",
                  overflow: "hidden",
                  boxShadow: theme.shadows[1],
                  "&:before": { display: "none" },
                  "&.Mui-expanded": {
                    boxShadow: theme.shadows[3],
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls={`panel-${curso.id}-content`}
                  id={`panel-${curso.id}-header`}
                  sx={{
                    backgroundColor: theme.palette.grey[50],
                    "&.Mui-expanded": {
                      backgroundColor: theme.palette.primary.light,
                      "& .MuiTypography-root": {
                        color: theme.palette.primary.contrastText,
                      },
                      "& .MuiChip-root": {
                        backgroundColor: theme.palette.primary.dark,
                        color: theme.palette.primary.contrastText,
                      },
                    },
                  }}
                >
                  <Typography variant="subtitle1" fontWeight={600} sx={{ flexGrow: 1 }}>
                    {curso.nombre}
                  </Typography>
                  <Chip
                    label={`${curso.materias.length} Materias`}
                    size="small"
                    sx={{ ml: 2 }}
                    color="primary"
                  />
                </AccordionSummary>
                <AccordionDetails sx={{ backgroundColor: theme.palette.background.default }}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2, fontStyle: curso.descripcion ? "normal" : "italic" }}
                  >
                    <b>Descripción:</b> {curso.descripcion || "Este curso no tiene descripción disponible."}
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Typography
                    variant="subtitle2"
                    fontWeight={600}
                    sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <SchoolIcon fontSize="small" />
                    Pensum (Materias)
                  </Typography>
                  <List dense sx={{ py: 0 }}>
                    {curso.materias && curso.materias.length > 0 ? (
                      curso.materias.map((materia) => (
                        <ListItem
                          key={materia.id}
                          sx={{
                            py: 1,
                            px: 2,
                            mb: 1,
                            backgroundColor: theme.palette.grey[100],
                            borderRadius: 1,
                            "&:hover": {
                              backgroundColor: theme.palette.grey[200],
                            },
                          }}
                        >
                          <ListItemText
                            primary={
                              <Typography fontWeight={600} color="text.primary">
                                {materia.nombre}
                              </Typography>
                            }
                            secondary={
                              <Typography variant="body2" color="text.secondary">
                                {materia.contenido || "Sin contenido disponible"}
                              </Typography>
                            }
                            secondaryTypographyProps={{ component: "div" }}
                          />
                        </ListItem>
                      ))
                    ) : (
                      <ListItem>
                        <ListItemText
                          primary={
                            <Typography color="text.secondary" fontStyle="italic">
                              No hay materias registradas para este curso.
                            </Typography>
                          }
                        />
                      </ListItem>
                    )}
                  </List>
                </AccordionDetails>
              </Accordion>
            ))}
          </List>
        ) : (
          <Paper
            elevation={0}
            sx={{
              p: 3,
              textAlign: "center",
              backgroundColor: theme.palette.grey[100],
              borderRadius: 2,
            }}
          >
            <SchoolIcon sx={{ fontSize: 48, color: theme.palette.grey[400], mb: 1 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No tienes cursos asignados
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Actualmente no estás asignado a ningún curso. Por favor, contacta con la administración
              si crees que esto es un error.
            </Typography>
          </Paper>
        )}
      </Paper>
    </Box>
  );
}

export default PageProfesor;