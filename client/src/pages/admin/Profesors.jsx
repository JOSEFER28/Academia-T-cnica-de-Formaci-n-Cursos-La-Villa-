import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Tooltip,
  MenuItem,
  Select,
  InputLabel,
  FormControl
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import {
  useGetProfesors,
  useCreateProfesor,
  useUpdateProfesor,
  useDeleteProfesor
} from '../../hooks/useProfesor';
import { useGetUsers } from '../../hooks/useUser.js';

const ProfesorForm = ({ open, onClose, onSubmit, initialData, users }) => {
  // Si es edición, usuario_id ya viene, si es creación, es ''
  const [form, setForm] = useState({
    usuario_id: initialData?.usuario_id || '',
    especialidad: initialData?.especialidad || '',
    experiencia: initialData?.experiencia || '',
    titulo_academico: initialData?.titulo_academico || ''
  });

  React.useEffect(() => {
    setForm({
      usuario_id: initialData?.usuario_id || '',
      especialidad: initialData?.especialidad || '',
      experiencia: initialData?.experiencia || '',
      titulo_academico: initialData?.titulo_academico || ''
    });
  }, [initialData, open]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSubmit(form);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initialData ? 'Editar Profesor' : 'Nuevo Profesor'}</DialogTitle>
      <DialogContent>
        <Box display="flex" flexDirection="column" gap={2} mt={1}>
          <FormControl fullWidth required>
            <InputLabel id="usuario-label">Usuario</InputLabel>
            <Select
              labelId="usuario-label"
              name="usuario_id"
              value={form.usuario_id}
              label="Usuario"
              onChange={handleChange}
              disabled={!!initialData} // No permitir cambiar usuario en edición
            >
              {users.map((user) => (
                <MenuItem key={user.id} value={user.id}>
                  {user.nombre} ({user.email})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Especialidad"
            name="especialidad"
            value={form.especialidad}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Experiencia"
            name="experiencia"
            value={form.experiencia}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Título Académico"
            name="titulo_academico"
            value={form.titulo_academico}
            onChange={handleChange}
            fullWidth
            required
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary" variant="outlined">
          Cancelar
        </Button>
        <Button
          onClick={handleSubmit}
          color="primary"
          variant="contained"
        >
          {initialData ? 'Actualizar' : 'Crear'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const Profesors = () => {
  const { data: profesors, isLoading, error } = useGetProfesors();
  const { data: users, isLoading: loadingUsers } = useGetUsers();
  const createProfesor = useCreateProfesor();
  const updateProfesor = useUpdateProfesor();
  const deleteProfesor = useDeleteProfesor();

  // Filtrar usuarios con rol de profesor (id_rol === 2)
  const profesoresUsuarios = useMemo(
    () => (users ? users.filter((u) => u.id_rol === 2) : []),
    [users]
  );

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const handleCreate = () => {
    setEditData(null);
    setOpenForm(true);
  };

  const handleEdit = (profesor) => {
    setEditData(profesor);
    setOpenForm(true);
  };

  const handleDelete = (usuario_id) => {
    deleteProfesor.mutate(usuario_id);
  };

  const handleFormSubmit = (form) => {
    if (editData) {
      updateProfesor.mutate(form);
    } else {
      createProfesor.mutate(form);
    }
    setOpenForm(false);
  };

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>
          Profesores
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<Add />}
          onClick={handleCreate}
        >
          Nuevo Profesor
        </Button>
      </Box>
      <Paper elevation={3}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell><b>Nombre</b></TableCell>
                <TableCell><b>Correo</b></TableCell>
                <TableCell><b>Especialidad</b></TableCell>
                <TableCell><b>Experiencia</b></TableCell>
                <TableCell><b>Título Académico</b></TableCell>
                <TableCell align="center"><b>Acciones</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading || loadingUsers ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ color: 'red' }}>
                    {error.message}
                  </TableCell>
                </TableRow>
              ) : profesors && profesors.length > 0 ? (
                profesors.map((profesor) => (
                  <TableRow key={profesor.usuario_id}>
                    <TableCell>{profesor.usuario?.nombre}</TableCell>
                    <TableCell>{profesor.usuario?.email}</TableCell>
                    <TableCell>{profesor.especialidad}</TableCell>
                    <TableCell>{profesor.experiencia}</TableCell>
                    <TableCell>{profesor.titulo_academico}</TableCell>
                    <TableCell align="center">
                      <Tooltip title="Editar">
                        <IconButton
                          color="primary"
                          onClick={() => handleEdit(profesor)}
                        >
                          <Edit />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Eliminar">
                        <IconButton
                          color="error"
                          onClick={() => handleDelete(profesor.usuario_id)}
                        >
                          <Delete />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No hay profesores registrados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <ProfesorForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={handleFormSubmit}
        initialData={editData}
        users={profesoresUsuarios}
      />
    </Box>
  );
};

export default Profesors;