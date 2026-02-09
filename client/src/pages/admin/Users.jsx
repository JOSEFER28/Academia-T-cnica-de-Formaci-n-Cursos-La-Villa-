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
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Badge as BadgeIcon,
  Lock as LockIcon,
  Public as PublicIcon
} from '@mui/icons-material';

import { useGetUsers, useCreateUser, useUpdateUser, useDeleteUser } from '../../hooks/useUser'



const Users = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { data: usuarios, isLoading } = useGetUsers()
  const { mutate: createUser } = useCreateUser(1)
  const { mutate: updateUser } = useUpdateUser()
  const { mutate: deleteUser } = useDeleteUser()

  const roles = ["Administrador", "Profesor", "Estudiante"];

  //const [__, setUsuarios] = useState(usuariosIniciales);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentUsuario, setCurrentUsuario] = useState({
    id: null,
    nombre: '',
    email: '',
    telefono: '',
    id_rol: '',
    password: '',
    fecha_nacimiento: '',
    direccion: '',
    cedula: '',
    estado: true
  });
  const [isEditing, setIsEditing] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' o 'table'

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentUsuario(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSwitchChange = (e) => {
    setCurrentUsuario(prev => ({
      ...prev,
      [e.target.name]: e.target.checked
    }));
  };

  const handleNewUsuario = () => {
    setCurrentUsuario({
      id: null,
      nombre: '',
      email: '',
      telefono: '',
      id_rol: '',
      password: '',
      fecha_nacimiento: '',
      direccion: '',
      cedula: '',
      estado: true
    });
    setIsEditing(false);
    setOpenDialog(true);
  };

  const handleEditUsuario = (usuario) => {
    console.log('Editando usuario:', usuario);
    const { password_hash } = usuario
    setCurrentUsuario({
      ...usuario,
      password: password_hash || '', // Si no hay password, dejarlo vacío
    });
    setIsEditing(true);
    setOpenDialog(true);
  };

  const handleSaveUsuario = () => {
    const { id, profesor, estudiante, password, password_hash, ...userData } = currentUsuario;
    if (isEditing) {
      console.log('Actualizando usuario:', userData);
      updateUser({ id, password_hash, ...userData });

    } else {
      createUser({ password, ...userData });


    }
    setOpenDialog(false);
  };

  const handleDeleteUsuario = (id) => {
    deleteUser(id)
  };

  const getRolColor = (rol) => {
    switch (rol) {
      case 'Administrador': return 'error';
      case 'Profesor': return 'primary';
      case 'Estudiante': return 'success';
      default: return 'default';
    }
  };

  if (isLoading) return <Typography variant="h6" align="center">Cargando usuarios...</Typography>;

  return (
    <div>
      {/* Barra de aplicación (AppBar) */}
      <AppBar position="static" style={{ backgroundColor: 'rgb(71, 77, 94)' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <PersonIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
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
              GESTIÓN DE USUARIOS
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
                onClick={handleNewUsuario}
                style={{
                  backgroundColor: 'rgb(60, 164, 156)',
                  borderRadius: '20px',
                  padding: '8px 20px',
                  textTransform: 'none',
                  fontWeight: 'bold'
                }}
              >
                Nuevo Usuario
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
            Usuarios Registrados
          </Typography>

          <Chip
            label={`${usuarios?.length} usuarios`}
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
            {usuarios?.map((usuario) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={usuario.id}>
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
                        <PersonIcon fontSize="large" />
                      </Avatar>
                      <Box>
                        <Typography variant="h6" component="h2" sx={{
                          fontWeight: 'bold',
                          color: 'rgb(71, 77, 94)'
                        }}>
                          {usuario.nombre}
                        </Typography>
                        <Chip
                          label={roles[usuario.id_rol - 1]}
                          size="small"
                          color={getRolColor(roles[usuario.id_rol - 1])}
                          sx={{ fontWeight: 'bold' }}
                        />
                      </Box>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <EmailIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {usuario.email}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <PhoneIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {usuario.telefono}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <PublicIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          Registro: {usuario.fecha_registro.split('T')[0]}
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
                        label={usuario.estado ? 'Activo' : 'Inactivo'}
                        color={usuario.estado ? 'success' : 'error'}
                        size="small"
                      />
                    </Box>
                  </CardContent>

                  <CardActions sx={{
                    justifyContent: 'flex-end',
                    borderTop: '1px solid rgba(0, 0, 0, 0.12)',
                    padding: theme.spacing(1, 2)
                  }}>
                    <IconButton
                      aria-label="editar"
                      onClick={() => handleEditUsuario(usuario)}
                      sx={{ color: 'rgb(60, 164, 156)' }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      aria-label="eliminar"
                      onClick={() => handleDeleteUsuario(usuario.id)}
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
                  <TableCell sx={{ color: 'white' }}>Usuario</TableCell>
                  <TableCell sx={{ color: 'white' }}>Email</TableCell>
                  <TableCell sx={{ color: 'white' }}>Teléfono</TableCell>
                  <TableCell sx={{ color: 'white' }}>Rol</TableCell>
                  <TableCell sx={{ color: 'white' }}>Estado</TableCell>
                  <TableCell sx={{ color: 'white' }}>Registro</TableCell>
                  <TableCell sx={{ color: 'white' }}>Acciones</TableCell>
                </TableRow>

              </TableHead>
              <TableBody>
                {usuarios.map((usuario) => (
                  <TableRow key={usuario.id}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{
                          bgcolor: 'rgb(60, 164, 156)',
                          mr: 2,
                          width: 36,
                          height: 36
                        }}>
                          <PersonIcon fontSize="small" />
                        </Avatar>
                        {usuario.nombre}
                      </Box>
                    </TableCell>
                    <TableCell>{usuario.email}</TableCell>
                    <TableCell>{usuario.telefono}</TableCell>
                    <TableCell>
                      <Chip
                        label={roles[usuario.id_rol - 1] || 'Desconocido'}
                        size="small"
                        color={getRolColor(roles[usuario.id_rol - 1])}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={usuario.estado ? 'Activo' : 'Inactivo'}
                        color={usuario.estado ? 'success' : 'error'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{usuario.fecha_registro.split('T')[0]}</TableCell>
                    <TableCell>
                      <IconButton
                        aria-label="editar"
                        onClick={() => handleEditUsuario(usuario)}
                        sx={{ color: 'rgb(60, 164, 156)' }}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        aria-label="eliminar"
                        onClick={() => handleDeleteUsuario(usuario.id)}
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

      {/* Diálogo para agregar/editar usuario */}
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
          {isEditing ? 'Editar Usuario' : 'Crear Nuevo Usuario'}
        </DialogTitle>

        <DialogContent sx={{
          padding: theme.spacing(2),
          marginTop: theme.spacing(3)
        }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} sx={{ marginTop: theme.spacing(2) }}>
              <TextField
                fullWidth
                label="Nombre completo"
                name="nombre"
                value={currentUsuario.nombre}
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

                  )
                }}
              />
            </Grid>


            <Grid item xs={12} sm={6} sx={{ marginTop: theme.spacing(2) }}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={currentUsuario.email}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <EmailIcon sx={{ color: 'action.active', mr: 1 }} />
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Teléfono"
                name="telefono"
                value={currentUsuario.telefono}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <PhoneIcon sx={{ color: 'action.active', mr: 1 }} />
                  ),
                }}
              />
            </Grid>

            {/* Password */}
            <Grid item xs={12} sm={6} >
              <TextField
                fullWidth
                label="Contraseña"
                name="password"
                type="password"
                value={currentUsuario.password}
                onChange={handleInputChange}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <LockIcon sx={{ color: 'action.active', mr: 1 }} />
                  ),
                }}
              />

              <Grid item xs={12} sm={6} sx={{ marginTop: theme.spacing(2) }}>
                <FormControl fullWidth variant="outlined" sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px'
                  }
                }}>
                  <InputLabel>Rol</InputLabel>
                  <Select
                    name="id_rol"
                    value={currentUsuario.id_rol}
                    onChange={handleInputChange}
                    label="Rol"
                    startAdornment={
                      <LockIcon sx={{ color: 'action.active', mr: 1 }} />
                    }
                  >
                    <MenuItem value="1">Administrador</MenuItem>
                    <MenuItem value="2">Profesor</MenuItem>
                    <MenuItem value="3">Estudiante</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={currentUsuario.estado}
                      onChange={handleSwitchChange}
                      name="estado"
                      color="primary"
                    />
                  }
                  label={currentUsuario.estado ? 'Usuario activo' : 'Usuario inactivo'}
                  sx={{
                    mt: 1,
                    '& .MuiTypography-root': {
                      fontWeight: 'bold',
                      color: 'text.primary'
                    }
                  }}
                />
              </Grid>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Fecha de nacimiento"
                name="fecha_nacimiento"
                type="date"
                value={currentUsuario.fecha_nacimiento}
                onChange={handleInputChange}
                variant="outlined"
                InputLabelProps={{ shrink: true }}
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
                label="Dirección"
                name="direccion"
                value={currentUsuario.direccion}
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
                label="Cédula"
                name="cedula"
                value={currentUsuario.cedula}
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
            onClick={handleSaveUsuario}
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
            {isEditing ? 'Actualizar Usuario' : 'Crear Usuario'}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Users;