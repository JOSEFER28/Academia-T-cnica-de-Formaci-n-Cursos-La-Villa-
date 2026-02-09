import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Box,
  Avatar,
  Chip,
  useTheme,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  School as SchoolIcon,
  Book as BookIcon,
  Grade as GradeIcon,
  Home as HomeIcon
} from '@mui/icons-material';

// Datos simulados para el estudiante y sus cursos
const studentData = {
  nombre: 'Ana Martínez',
  email: 'ana.martinez@example.com',
  telefono: '+1 456 789 0123',
  carrera: 'Ingeniería de Software',
  semestre: 5,
};

const coursesData = [
  {
    id: 1,
    nombre: 'Desarrollo Web Avanzado',
    profesor: 'Dr. Carlos Rodríguez',
    creditos: 4,
    calificacion: 'A'
  },
  {
    id: 2,
    nombre: 'Bases de Datos II',
    profesor: 'Dra. Laura Gómez',
    creditos: 4,
    calificacion: 'B+'
  },
  {
    id: 3,
    nombre: 'Inteligencia Artificial',
    profesor: 'Dr. Juan Pérez',
    creditos: 3,
    calificacion: 'A-'
  },
  {
    id: 4,
    nombre: 'Sistemas Operativos',
    profesor: 'Ing. Sofia Castillo',
    creditos: 3,
    calificacion: 'C'
  }
];

const Students = () => {
  const theme = useTheme();

  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'success';
    if (grade.startsWith('B')) return 'primary';
    if (grade.startsWith('C')) return 'warning';
    return 'error';
  };

  return (
    <div>
      {/* Barra de aplicación (AppBar) */}
      <AppBar position="static" style={{ backgroundColor: 'rgb(71, 77, 94)' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <SchoolIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="#"
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.2rem',
                color: 'inherit',
                textDecoration: 'none',
                flexGrow: 1
              }}
            >
              PORTAL DEL ESTUDIANTE
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar sx={{ bgcolor: 'rgb(60, 164, 156)' }}>
                {studentData.nombre.charAt(0)}
              </Avatar>
              <Typography sx={{ display: { xs: 'none', sm: 'block' } }}>
                {studentData.nombre}
              </Typography>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Contenido principal */}
      <Container maxWidth="xl" style={{ marginTop: theme.spacing(4), marginBottom: theme.spacing(4) }}>
        <Grid container spacing={4}>
          {/* Columna de Perfil del Estudiante */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ borderRadius: '12px', overflow: 'hidden' }}>
              <Box sx={{
                p: 3,
                backgroundColor: 'rgb(60, 164, 156)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <Avatar sx={{
                  width: 80,
                  height: 80,
                  mb: 2,
                  bgcolor: 'white',
                  color: 'rgb(60, 164, 156)',
                  fontSize: '2.5rem'
                }}>
                  <PersonIcon fontSize="inherit" />
                </Avatar>
                <Typography variant="h5" fontWeight="bold">{studentData.nombre}</Typography>
                <Typography variant="body1">{studentData.carrera}</Typography>
              </Box>
              <List>
                <ListItem>
                  <ListItemIcon><EmailIcon sx={{ color: 'rgb(60, 164, 156)' }} /></ListItemIcon>
                  <ListItemText primary="Email" secondary={studentData.email} />
                </ListItem>
                <Divider variant="inset" component="li" />
                <ListItem>
                  <ListItemIcon><PhoneIcon sx={{ color: 'rgb(60, 164, 156)' }} /></ListItemIcon>
                  <ListItemText primary="Teléfono" secondary={studentData.telefono} />
                </ListItem>
                <Divider variant="inset" component="li" />
                <ListItem>
                  <ListItemIcon><HomeIcon sx={{ color: 'rgb(60, 164, 156)' }} /></ListItemIcon>
                  <ListItemText primary="Semestre" secondary={studentData.semestre} />
                </ListItem>
              </List>
            </Paper>
          </Grid>

          {/* Columna de Cursos Matriculados */}
          <Grid item xs={12} md={8}>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'rgb(71, 77, 94)', mb: 3 }}>
              Mis Cursos
            </Typography>
            <Grid container spacing={3}>
              {coursesData.map((course) => (
                <Grid item xs={12} sm={6} key={course.id}>
                  <Card sx={{ height: '100%', borderRadius: '12px', transition: 'transform 0.3s, box-shadow 0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' } }}>
                    <CardContent sx={{ padding: theme.spacing(3) }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Box>
                          <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold', color: 'rgb(71, 77, 94)', mb: 1 }}>{course.nombre}</Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', mb: 2 }}><PersonIcon fontSize="small" sx={{ mr: 1 }} /><Typography variant="body2">{course.profesor}</Typography></Box>
                        </Box>
                        <Chip avatar={<GradeIcon />} label={course.calificacion} color={getGradeColor(course.calificacion)} sx={{ fontWeight: 'bold' }} />
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}><BookIcon fontSize="small" sx={{ mr: 1 }} /><Typography variant="body2">{course.creditos} créditos</Typography></Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
};

export default Students;