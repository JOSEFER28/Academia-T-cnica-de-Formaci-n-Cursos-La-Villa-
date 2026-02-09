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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Switch,
  FormControlLabel
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  School as SchoolIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Badge as BadgeIcon,
  CalendarToday as CalendarIcon,
  Home as HomeIcon,
  AssignmentInd as AssignmentIndIcon
} from '@mui/icons-material';

import { useGetStudents, useCreateStudent, useUpdateStudent, useDeleteStudent } from '../../hooks/useStudent';
import { useGetUsers } from '../../hooks/useUser';
import { useGetCourses } from '../../hooks/useCourse'


const Students = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { data: estudiantes, isLoading } = useGetStudents();
  const { mutate: createStudent } = useCreateStudent();
  const { mutate: updateStudent } = useUpdateStudent();
  const { mutate: deleteStudent } = useDeleteStudent();
  const { data: usuarios } = useGetUsers();
  const { data: courses } = useGetCourses()

  const users_students = usuarios?.filter(u => u.id_rol == 3)

  const [openDialog, setOpenDialog] = useState(false);
  const [currentEstudiante, setCurrentEstudiante] = useState({
    usuario_id: null,
    nivel_educativo: '',
    intereses: '',
    curso_id: ''

  });
  const [isEditing, setIsEditing] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' o 'table'


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentEstudiante(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSwitchChange = (e) => {
    setCurrentEstudiante(prev => ({
      ...prev,
      [e.target.name]: e.target.checked
    }));
  };

  const handleNewEstudiante = () => {
    setCurrentEstudiante({
      
      usuario_id: '',
      nivel_educativo: '',
      intereses: '',
      curso_id: ''

    })
    setIsEditing(false);
    setOpenDialog(true);
  };

  const handleEditEstudiante = (estudiante) => {
    setCurrentEstudiante({
      id: estudiante.id,
      usuario_id: estudiante.usuario_id,
      nivel_educativo: estudiante.nivel_educativo,
      intereses: estudiante.intereses,
      
    });
    setIsEditing(true);
    setOpenDialog(true);
  };

  const handleSaveEstudiante = () => {
    if (isEditing) {
      updateStudent(currentEstudiante);
    } else {
      createStudent(currentEstudiante);
    }
    setOpenDialog(false);
  };

  const handleDeleteEstudiante = (id) => {
    deleteStudent(id);
  };

  const getEstadoColor = (estado) => {
    return estado ? 'success' : 'error';
  };

  if (isLoading) return <Typography variant="h6" align="center">Cargando estudiantes...</Typography>;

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
              GESTIÓN DE ESTUDIANTES
            </Typography>

            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={viewMode === 'table'}
                    onChange={() => setViewMode(viewMode === 'grid' ? 'table' : 'grid')}
                    color="secondary"
                  />
                }
                label={viewMode === 'table' ? 'Vista tabla' : 'Vista tarjetas'}
                sx={{ color: 'white' }}
              />

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleNewEstudiante}
                style={{
                  backgroundColor: 'rgb(60, 164, 156)',
                  borderRadius: '20px',
                  padding: '8px 20px',
                  textTransform: 'none',
                  fontWeight: 'bold'
                }}
              >
                Nuevo Estudiante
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
          <Typography variant="h4" component="h1" sx={{
            fontWeight: 'bold',
            color: 'rgb(71, 77, 94)'
          }}>
            Estudiantes Registrados
          </Typography>

          <Chip
            label={`${estudiantes?.length} estudiantes`}
            variant="outlined"
            sx={{
              borderColor: 'rgb(60, 164, 156)',
              color: 'rgb(60, 164, 156)',
              fontWeight: 'bold'
            }}
          />
        </Box>

        {/* Vista de cuadrícula */}
        {viewMode === 'grid' && (
          <Grid container spacing={3}>
            {estudiantes?.map((estudiante) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={estudiante.usuario_id}>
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
                  <CardContent sx={{ flexGrow: 1, padding: theme.spacing(3) }}>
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
                      <Box>
                        <Typography variant="h6" component="h2" sx={{
                          fontWeight: 'bold',
                          color: 'rgb(71, 77, 94)'
                        }}>
                          {estudiante.usuario.nombre}
                        </Typography>

                      </Box>
                    </Box>

                    <Box sx={{ mb: 2 }}>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <EmailIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {estudiante.usuario.email}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <PhoneIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {estudiante.usuario.telefono}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mt: 2
                    }}>
                      <Chip
                        label={estudiante.usuario.estado ? 'Activo' : 'Inactivo'}
                        color={getEstadoColor(estudiante.usuario.estado)}
                        size="small"
                      />
                      <Typography variant="caption" color="text.secondary">
                        Cédula: {estudiante.usuario.cedula}
                      </Typography>
                    </Box>
                  </CardContent>

                  <CardActions sx={{
                    justifyContent: 'flex-end',
                    borderTop: '1px solid rgba(0, 0, 0, 0.12)',
                    padding: theme.spacing(1, 2)
                  }}>
                    <IconButton
                      aria-label="editar"
                      onClick={() => handleEditEstudiante(estudiante)}
                      sx={{ color: 'rgb(60, 164, 156)' }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      aria-label="eliminar"
                      onClick={() => handleDeleteEstudiante(estudiante.id)}
                      sx={{ color: 'rgb(71, 77, 94)' }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Vista de tabla */}
        {viewMode === 'table' && (
          <TableContainer component={Paper} sx={{ borderRadius: '12px', overflow: 'hidden' }}>
            <Table>
              <TableHead sx={{ backgroundColor: 'rgb(71, 77, 94)' }}>
                <TableRow>
                  <TableCell sx={{ color: 'white' }}>Estudiante</TableCell>

                  <TableCell sx={{ color: 'white' }}>Email</TableCell>
                  <TableCell sx={{ color: 'white' }}>Teléfono</TableCell>

                  <TableCell sx={{ color: 'white' }}>Estado</TableCell>
                  <TableCell sx={{ color: 'white' }}>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {estudiantes.map((estudiante) => (
                  <TableRow key={estudiante.usuario_id}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{
                          bgcolor: 'rgb(60, 164, 156)',
                          mr: 2,
                          width: 36,
                          height: 36
                        }}>
                          <SchoolIcon fontSize="small" />
                        </Avatar>
                        {estudiante.usuario.nombre}
                      </Box>
                    </TableCell>

                    <TableCell>{estudiante.usuario.email}</TableCell>
                    <TableCell>{estudiante.usuario.telefono}</TableCell>

                    <TableCell>

                      <Chip
                        label={estudiante.usuario.estado ? 'Activo' : 'Inactivo'}
                        color={getEstadoColor(estudiante.usuario.estado)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        aria-label="editar"
                        onClick={() => handleEditEstudiante(estudiante)}
                        sx={{ color: 'rgb(60, 164, 156)' }}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        aria-label="eliminar"
                        onClick={() => handleDeleteEstudiante(estudiante.id)}
                        sx={{ color: 'rgb(71, 77, 94)' }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>

      {/* Diálogo para agregar/editar estudiante */}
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
          paddingX: theme.spacing(3),
          marginBottom: theme.spacing(2)
        }}>
          {isEditing ? 'Editar Estudiante' : 'Registrar Nuevo Estudiante'}
        </DialogTitle>


        <DialogContent sx={{
          padding: theme.spacing(2),
          marginTop: theme.spacing(3)
        }}>
          <Grid container spacing={3}>
            {/* Selector de usuario */}
            <Grid item xs={12} sm={6} sx={{ marginTop: theme.spacing(3) }}>
              <FormControl fullWidth variant="outlined" sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}>
                <InputLabel id="usuario-label">Usuario</InputLabel>
                <Select
                  labelId="usuario-label"
                  name="usuario_id"
                  value={currentEstudiante.usuario_id || ''}
                  onChange={handleInputChange}
                  label="Usuario"
                >
                  <MenuItem value="">
                    <em>Selecciona un usuario</em>
                  </MenuItem>
                  {users_students?.map((usuario) => (
                    <MenuItem key={usuario.id} value={usuario.id}>
                      {usuario.nombre} ({usuario.email})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Selector de curso */}
            <Grid item xs={12} sm={6} sx={{ marginTop: theme.spacing(3) }}>
              <FormControl fullWidth variant="outlined" sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px'
                }
              }}>
                <InputLabel id="curso-label">Curso</InputLabel>
                <Select
                  labelId="curso-label"
                  name="curso_id"
                  value={currentEstudiante.curso_id || ''}
                  onChange={handleInputChange}
                  label="Curso"
                >
                  <MenuItem value="">
                    <em>Selecciona un curso</em>
                  </MenuItem>
                  {courses?.map(c => (
                    <MenuItem key={c.id} value={c.id}>
                      {c.nombre}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Nivel Educativo */}
            <Grid item xs={12} sm={6} sx={{ marginTop: theme.spacing(3) }}>
              <TextField
                fullWidth
                label="Nivel Educativo"
                name="nivel_educativo"
                value={currentEstudiante.nivel_educativo}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <AssignmentIndIcon sx={{ color: 'action.active', mr: 1 }} />
                  ),
                }}
              />
            </Grid>

            {/* Intereses */}
            <Grid item xs={12} sm={6} sx={{ marginTop: theme.spacing(3) }}>
              <TextField
                fullWidth
                label="Intereses (separados por coma)"
                name="intereses"
                value={currentEstudiante.intereses}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <BadgeIcon sx={{ color: 'action.active', mr: 1 }} />
                  ),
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
            onClick={handleSaveEstudiante}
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
            {isEditing ? 'Actualizar Estudiante' : 'Registrar Estudiante'}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Students;