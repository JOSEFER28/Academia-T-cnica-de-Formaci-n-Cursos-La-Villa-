import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  useMediaQuery,
  useTheme,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Avatar,
  Chip,
  InputAdornment
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  School as SchoolIcon,
  AccessTime as AccessTimeIcon,
  Star as StarIcon,
  StarHalf as StarHalfIcon,
  StarBorder as StarBorderIcon,
} from '@mui/icons-material';

import { useGetCourses, useCreateCourse, useUpdateCourse, useDeleteCourse } from '../../hooks/useCourse';
import { useGetProfesors } from "../../hooks/useProfesor"



const Courses = () => {
  const { data: cursos, isPending, isError } = useGetCourses();
  const { mutate: createCourse } = useCreateCourse();
  const { mutate: updateCourse } = useUpdateCourse();
  const { mutate: deleteCourse} = useDeleteCourse();

  const { data: profesores } = useGetProfesors();

  


  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [__, setCursos] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentCurso, setCurrentCurso] = useState({
    id: null,
    nombre: '',
    descripcion: '',
    nivel: '',
    duracion_semanas: '',
    rating: 0,
    profesor_id: '',
    fecha_inicio: '',
    fecha_fin: '',
    horario: '',
    ubicacion: '',
    precio: '',
    estado: 'activo',
    capacidad_maxima: 30,
    imagen_url: 'http:image.com'
  });


  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentCurso(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNewCurso = () => {
    setCurrentCurso({
    id: null,
    nombre: '',
    descripcion: '',
    nivel: '',
    duracion_semanas: '',
    rating: 0,
    profesor_id: '',
    fecha_inicio: '',
    fecha_fin: '',
    horario: '',
    ubicacion: '',
    precio: '',
    estado: 'activo',
    capacidad_maxima: 30,
    imagen_url: 'http:imagen.com'
    
  });
    setIsEditing(false);
    setOpenDialog(true);
  };

  const handleEditCurso = (curso) => {
    setCurrentCurso(curso);
    setIsEditing(true);
    setOpenDialog(true);
  };

  const handleSaveCurso = () => {
    const { id, profesores,...curso} = currentCurso;
    if (isEditing) {
      
      updateCourse({ id, ...curso });
      
    } else {
      createCourse(curso);
      //console.log('Curso creado:', curso);
    }
    setOpenDialog(false);
  };

  const handleDeleteCurso = (id) => {
    deleteCourse(id);
  };

  const renderRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarIcon key={`full-${i}`} fontSize="small" color="primary" />);
    }

    if (hasHalfStar) {
      stars.push(<StarHalfIcon key="half" fontSize="small" color="primary" />);
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<StarBorderIcon key={`empty-${i}`} fontSize="small" color="primary" />);
    }

    return stars;
  };

  if (isPending) return <div>Cargando cursos...</div>;
  if (isError) return <div>Error al cargar los cursos.</div>;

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
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
                flexGrow: 1
              }}
            >
              Gestion de cursos
            </Typography>

            <Box sx={{ flexGrow: 0 }}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleNewCurso}
                style={{
                  backgroundColor: 'rgb(60, 164, 156)',
                  borderRadius: '20px',
                  padding: '8px 20px',
                  textTransform: 'none',
                  fontWeight: 'bold'
                }}
              >
                Nuevo Curso
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Contenido principal */}
      <Container maxWidth="xl" style={{ marginTop: theme.spacing(4), marginBottom: theme.spacing(4) }}>
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4
        }}>


          <Chip
            label={`${cursos?.length} cursos disponibles`}
            variant="outlined"
            sx={{
              borderColor: 'rgb(60, 164, 156)',
              color: 'rgb(60, 164, 156)',
              fontWeight: 'bold'
            }}
          />
        </Box>

        {/* Lista de cursos */}
        <Grid container spacing={3}>
          {cursos?.map((curso) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={curso.id}>
              <Card sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '12px',
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                }
              }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    mb: 2
                  }}>
                    <Avatar sx={{
                      bgcolor: 'rgb(60, 164, 156)',
                      mr: 2,
                      width: 56,
                      height: 56
                    }}>
                      <SchoolIcon fontSize="large" />
                    </Avatar>
                    <Typography variant="h6" component="h2" sx={{
                      fontWeight: 'bold',
                      color: 'rgb(71, 77, 94)'
                    }}>
                      {curso.nombre}
                    </Typography>
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {curso.descripcion}
                  </Typography>

                  <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    mb: 1
                  }}>
                    <Chip
                      label={curso.nivel}
                      size="small"
                      sx={{
                        mr: 1,
                        backgroundColor: curso.nivel === 'Principiante' ? '#e3f2fd' :
                          curso.nivel === 'Intermedio' ? '#e8f5e9' : '#ffebee',
                        color: curso.nivel === 'Principiante' ? '#1976d2' :
                          curso.nivel === 'Intermedio' ? '#2e7d32' : '#c62828',
                        fontWeight: 'bold'
                      }}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', ml: 'auto' }}>
                      <AccessTimeIcon fontSize="small" sx={{ mr: 0.5, color: 'text.secondary' }} />
                      <Typography variant="caption" color="text.secondary">
                        {curso.duracion_semanas} semanas
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mt: 2
                  }}>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {renderRatingStars(curso.rating)}
                      <Typography variant="caption" sx={{ ml: 0.5 }}>
                        ({curso.rating})
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Typography variant="body" color="black" sx={{ mb: 2, mt: 2 }}>
                    Precio {curso.precio}$
                  </Typography>
                </CardContent>

                <CardActions sx={{
                  justifyContent: 'flex-end',
                  borderTop: '1px solid rgba(0, 0, 0, 0.12)',
                  padding: theme.spacing(1, 2)
                }}>
                  <IconButton
                    aria-label="editar"
                    onClick={() => handleEditCurso(curso)}
                    sx={{ color: 'rgb(60, 164, 156)' }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    aria-label="eliminar"
                    onClick={() => handleDeleteCurso(curso.id)}
                    sx={{ color: 'rgb(71, 77, 94)' }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Diálogo para agregar/editar curso */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)'
          }
        }}
      >
        <DialogTitle sx={{
          backgroundColor: 'rgb(71, 77, 94)',
          color: 'white',
          fontWeight: 'bold',
          paddingY: theme.spacing(1.5),
          paddingX: theme.spacing(3) // Mantén el horizontal si lo deseas
        }}>
          {isEditing ? 'Editar Curso' : 'Crear Nuevo Curso'}
        </DialogTitle>

        <DialogContent sx={{ padding: theme.spacing(5) }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sx={{ marginTop: theme.spacing(2)}}>
              <TextField
                fullWidth
                label="Nombre del curso"
                name="nombre"
                value={currentCurso.nombre}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sx={{ marginTop: theme.spacing(2)}}>
              <TextField
                fullWidth
                label="Descripción"
                name="descripcion"
                value={currentCurso.descripcion}
                onChange={handleInputChange}
                variant="outlined"
                multiline
                rows={4}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} >
              <FormControl fullWidth variant="outlined" sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}>
                <InputLabel>Profesor</InputLabel>
                <Select
                  name="profesor_id"
                  value={currentCurso.profesor_id || ''} 
                  onChange={handleInputChange}
                  label="Profesor"
                >
                  
                  {profesores?.map((profesor) => (
                    <MenuItem key={profesor.usuario_id} value={profesor.usuario_id}>
                      {profesor.usuario.nombre}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Ubicación"
                name="ubicacion"
                value={currentCurso.ubicacion}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Fecha de inicio"
                name="fecha_inicio"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={currentCurso.fecha_inicio}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Fecha de fin"
                name="fecha_fin"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={currentCurso.fecha_fin}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Horario"
                name="horario"
                value={currentCurso.horario}
                onChange={handleInputChange}
                variant="outlined"
                placeholder="Ej: Lunes y Miércoles 18:00-20:00"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Precio"
                name="precio"
                type="number"
                value={currentCurso.precio}
                onChange={handleInputChange}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  inputProps: { min: 0 }
                }}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth variant="outlined" sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}>
                <InputLabel>Estado</InputLabel>
                <Select
                  name="estado"
                  value={currentCurso.estado}
                  onChange={handleInputChange}
                  label="Estado"
                >
                  <MenuItem value="planificado">Planificado</MenuItem>
                  <MenuItem value="en_progreso">En Progreso</MenuItem>
                  <MenuItem value="completado">Completado</MenuItem>
                  <MenuItem value="cancelado">Cancelado</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Campos originales */}
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth variant="outlined" sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}>
                <InputLabel>Nivel</InputLabel>
                <Select
                  name="nivel"
                  value={currentCurso.nivel}
                  onChange={handleInputChange}
                  label="Nivel"
                >
                  <MenuItem value="principiante">Principiante</MenuItem>
                  <MenuItem value="intermedio">Intermedio</MenuItem>
                  <MenuItem value="avanzado">Avanzado</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Duración (semanas)"
                name="duracion_semanas"
                type="number"
                value={currentCurso.duracion_semanas}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Grid>

            

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Rating (0-5)"
                name="rating"
                type="number"
                inputProps={{ min: 0, max: 5, step: 0.1 }}
                value={currentCurso.rating}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{
          padding: theme.spacing(3),
          borderTop: '1px solid rgba(0, 0, 0, 0.12)'
        }}>
          <Button
            onClick={() => setOpenDialog(false)}
            sx={{
              color: 'rgb(71, 77, 94)',
              fontWeight: 'bold',
              borderRadius: '8px',
              padding: '8px 20px'
            }}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSaveCurso}
            sx={{
              backgroundColor: 'rgb(60, 164, 156)',
              color: 'white',
              fontWeight: 'bold',
              borderRadius: '8px',
              padding: '8px 20px',
              '&:hover': {
                backgroundColor: 'rgb(50, 154, 146)'
              }
            }}
          >
            {isEditing ? 'Actualizar Curso' : 'Crear Curso'}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Courses;