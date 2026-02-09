import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Toolbar,
  useMediaQuery,
  useTheme,
  Card,
  CardContent,
  CardActions,
  Grid,
  Divider,
  InputAdornment,
  Chip,
  Select,
  TextareaAutosize
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  School as SchoolIcon,
  Search as SearchIcon,
} from '@mui/icons-material';

import useAuthStore from "../../store/useAuthStore";


import { useGetMaterias, useCreateMateria, useUpdateMateria, useDeleteMateria } from '../../hooks/useMateria.js';
import { useGetCourseByProfesorId } from "../../hooks/useCourse.js";






const PageProfesorMaterias = () => {
  const { user } = useAuthStore();
  const [errors, setErrors] = useState({});
  
  const { data: cursos, isLoading: loadingCursos } = useGetCourseByProfesorId(user.id);
  const subjects = cursos
  ? cursos.flatMap(curso =>
      (curso.materias || []).map(materia => ({
        ...materia,
        id_curso: curso.id,
        nombre_curso: curso.nombre
      }))
    )
  : [];

  const { mutate: createMateria} = useCreateMateria();
  const { mutate: updateMateria } = useUpdateMateria();
  const { mutate: deleteMateria } = useDeleteMateria();



  const [openDialog, setOpenDialog] = useState(false);
  const [currentSubject, setCurrentSubject] = useState(null);
  const [dialogType, setDialogType] = useState('create');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');


  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  

  

  // Filtrado de materias
  const filteredSubjects = subjects
  ?.filter(subject =>
    subject?.nombre?.toLowerCase().includes(searchTerm.toLowerCase())
  )
  ?.filter(subject =>
    selectedCourseId ? subject?.id_curso === selectedCourseId : true
  );

  
  

  // Manejo del diálogo
  const handleOpenCreateDialog = () => {
    setCurrentSubject({
      id: null,
      nombre: '',
      contenido: '',
      lapso: '',
      id_curso: '',
      nombre_curso: '',
    })
    setDialogType('create');
    setOpenDialog(true);
  };

  const handleOpenEditDialog = (subject) => {
    setCurrentSubject({ ...subject });
    setDialogType('edit');
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentSubject({
      ...currentSubject,
      [name]: value
    });

    // Limpiar el error del campo modificado
  if (errors[name]) {
    setErrors(prevErrors => ({
      ...prevErrors,
      [name]: undefined
    }));
  }
  };

  // Validación de campos
const validateFields = () => {
  const newErrors = {};
  if (!currentSubject.nombre) newErrors.nombre = 'El nombre es obligatorio';
  if (!currentSubject.contenido) newErrors.contenido = 'El contenido es obligatorio';
  if (!currentSubject.lapso) newErrors.lapso = 'El lapso es obligatorio';
  if (!currentSubject.id_curso) newErrors.id_curso = 'Debes seleccionar un curso';
  setErrors(newErrors);

  

  
  
  return Object.keys(newErrors).length === 0;
};

  // Operaciones CRUD
  const handleSubmit = () => {

    if(!validateFields())  return;
    const { id, nombre_curso, ...dataSubject } = currentSubject;
    if (dialogType === 'create') {
      // Crear nueva materia
      
      
      createMateria(dataSubject);
      
    } else {
      // Actualizar materia existente
      updateMateria({ id, ...dataSubject });
      
    }
    handleCloseDialog();
  };

  const handleDelete = (id) => {
    deleteMateria(id)
  };

  // Vista de tabla para desktop
  const renderDesktopView = () => (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table sx={{ minWidth: 650 }} aria-label="tabla de materias">
        <TableHead>
          <TableRow>
            <TableCell>Nombre</TableCell>
            <TableCell>Contenido</TableCell>

            <TableCell>Curso</TableCell>
            <TableCell align="center">Lapso</TableCell>

            <TableCell align="center">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredSubjects?.map((subject) => (
            <TableRow key={subject.id}>
              <TableCell>{subject?.nombre}</TableCell>
              <TableCell>{subject?.contenido}</TableCell>
              <TableCell>{subject?.nombre_curso}</TableCell>
              <TableCell>{subject?.lapso}</TableCell>

              <TableCell align="center">
                <IconButton
                  aria-label="editar"
                  onClick={() => handleOpenEditDialog(subject)}
                  color="primary"
                >
                  <EditIcon />
                </IconButton>
                <IconButton
                  aria-label="eliminar"
                  onClick={() => handleDelete(subject.id)}
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  // Vista de tarjetas para móvil
  const renderMobileView = () => (
    <Grid container spacing={2} sx={{ mt: 2 }}>
      {filteredSubjects?.map((subject) => (
        <Grid item xs={12} key={subject.id}>
          <Card elevation={3}>
            <CardContent>
              <Box display="flex" justifyContent="space-between">
                <Typography variant="h6" component="div">
                  {subject?.nombre}
                </Typography>

              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>

                <strong>Contenido:</strong> <br/>

                {subject?.contenido}


              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Curso:</strong> {subject?.nombre_curso}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Lapso:</strong> {subject.lapso}
              </Typography>

            </CardContent>
            <Divider />
            <CardActions sx={{ justifyContent: 'flex-end' }}>
              <IconButton
                aria-label="editar"
                onClick={() => handleOpenEditDialog(subject)}
                color="primary"
                size="small"
              >
                <EditIcon fontSize="small" />
              </IconButton>
              <IconButton
                aria-label="eliminar"
                onClick={() => handleDelete(subject.id)}
                color="error"
                size="small"
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  if(loadingCursos) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">Cargando Materias...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Toolbar sx={{ p: 0, mb: 2 }}>
        <Typography variant="h4" component="h1" sx={{ flexGrow: 1 }}>
          <SchoolIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          Gestión de Materias
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenCreateDialog}
          sx={{ whiteSpace: 'nowrap' }}
        >
          Nueva Materia
        </Button>
      </Toolbar>

      {/* Filtro por curso */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={6}>
          <TextField
            select
            fullWidth
            label="Filtrar por curso"
            value={selectedCourseId}
            onChange={e => setSelectedCourseId(e.target.value)}
          >
            <MenuItem value="">Todos los cursos</MenuItem>
            {cursos?.map(curso => (
              <MenuItem key={curso.id} value={curso.id}>
                {curso.nombre}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
          {/* Barra de búsqueda */}
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Buscar materias por nombre o código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Grid>
      </Grid>

      {/* Vista condicional según dispositivo */}
      {isMobile ? renderMobileView() : renderDesktopView()}

      {/* Diálogo para crear/editar materias */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>
          {dialogType === 'create' ? 'Nueva Materia' : 'Editar Materia'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
              <Select
                 name='id_curso'
                 value={currentSubject?.id_curso || ''}
                  onChange={handleInputChange}
                fullWidth
                required
                error={!!errors.id_curso}
              
              >
                <MenuItem value="">
                  Selecciona un curso
                </MenuItem>
                
                
                {cursos?.map((curso) => (
                  <MenuItem key={curso.id} value={curso.id}>
                    {curso.nombre}
                  </MenuItem>
                ))} 
              </Select>
              {errors.id_curso && (
                <Typography variant="caption" color="error" sx={{ ml: 1 }}>
                  {errors.id_curso}
                </Typography>
              )}
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                margin="normal"
                name="nombre"
                label="Nombre de la materia"
                value={currentSubject?.nombre || ''}
                onChange={handleInputChange}
                required
                error={!!errors.nombre}
                helperText={errors.nombre}
              />
            </Grid>
            <Grid item xs={12} sm={6} spacing={10}>
              <TextField
                fullWidth
                margin="normal"
                name="contenido"
                label="Contenido"
                multiline
                rows={10}
                value={currentSubject?.contenido || ''}
                onChange={handleInputChange}
                required
                error={!!errors.contenido}
                helperText={errors.contenido} 
              />
            </Grid>
            <Grid item xs={12} sm={6} spacing={10}>
              <TextField
                margin="normal"
                name="lapso"
                label="lapso"
                value={currentSubject?.lapso || ''}
                onChange={handleInputChange}
                required
                type='number'
                error={!!errors.lapso}
                helperText={errors.lapso}
              />
            </Grid>
            
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="inherit">
            Cancelar
          </Button>
          <Button onClick={handleSubmit} variant="contained">
            {dialogType === 'create' ? 'Crear' : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PageProfesorMaterias;