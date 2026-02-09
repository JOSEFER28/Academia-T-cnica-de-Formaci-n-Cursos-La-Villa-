import React, { useState } from 'react';
import {
  AppBar,
  CardActions,

  Toolbar,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Button,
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
  Tabs,
  Tab,
  Badge,
  TextField,
  InputAdornment,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  AttachMoney as AttachMoneyIcon,
  AccountBalanceWallet as WalletIcon,
  SwapHoriz as TransferIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Person as PersonIcon,
  School as SchoolIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Receipt as ReceiptIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  ArrowBack as ArrowBackIcon,
  Edit
} from '@mui/icons-material';

import { useGetPayments, useCreatePayment, useUpdatePayment, useDeletePayment } from '../../hooks/usePayment';
import { useGetStudents } from '../../hooks/useStudent';
import { useGetCourses } from '../../hooks/useCourse';




const Payments = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const { data: pagos } = useGetPayments();
  const { mutate: createPago } = useCreatePayment();
  const { mutate: updatePago } = useUpdatePayment();
  const { mutate: deletePago } = useDeletePayment();

  const { data: estudiantes } = useGetStudents();
  const { data: cursos } = useGetCourses();

  const [openDialog, setOpenDialog] = useState(false);
  const [openMobileFilters, setOpenMobileFilters] = useState(false);
  const [currentPago, setCurrentPago] = useState({
    id: null,
    estudianteId: '',
    cursoId: '',
    monto: '',
    moneda: 'USD',
    metodo: 'transferencia',
    referencia: '',
    fecha: new Date().toISOString().split('T')[0],
    estado: 'pendiente',
    observaciones: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [tabValue, setTabValue] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    metodo: '',
    moneda: '',
    estado: '',
    curso: ''
  });

  // Obtener datos relacionados
  const getEstudiante = (id) => estudiantes?.find(e => e.usuario_id === id);
  const getCurso = (id) => cursos?.find(c => c.id === id);

  // Manejar cambios
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentPago(prev => ({ ...prev, [name]: value }));
  };

  // Manejar nuevo pago
  const handleNewPago = () => {
    setCurrentPago({
      id: null,
      id_estudiante: '',
      curso_id: '',
      monto: '',
      moneda: 'USD',
      metodo: 'pago movil',
      referencia: '',
      fecha: new Date().toISOString().split('T')[0],
      estado: 'pendiente',
    });
    setIsEditing(false);
    setOpenDialog(true);
  };

  // Manejar edición de pago
  const handleEditPago = (pago) => {
    setCurrentPago({
      id: pago.id,
      id_estudiante: pago.id_estudiante,
      curso_id: pago.curso_id,
      monto: pago.monto,
      moneda: pago.moneda,
      metodo: pago.metodo,
      referencia: pago.referencia,
      fecha: pago.fecha,
      estado: pago.estado,
    });
    setIsEditing(true);
    setOpenDialog(true);
  };

  // Guardar pago
  const handleSavePago = () => {
    const { id, ...Newpago } = currentPago;
    if (isEditing) {
      updatePago(currentPago)
      
    } else {
      createPago(Newpago);
    }
    setOpenDialog(false);
  };

  // Eliminar pago
  const handleDeletePago = (id) => {
    deletePago(id)
  };

  // Filtrar pagos
  const filteredPagos = pagos?.filter(pago => {
    if (tabValue !== 'todos' && pago.estado !== tabValue) return false;

    if (searchTerm) {

      const estudiante = getEstudiante(pago.id_estudiante);
      const searchLower = searchTerm.toLowerCase();

      if (
        !estudiante.usuario.nombre.toLowerCase().includes(searchLower) &&
        !pago.referencia.toLowerCase().includes(searchLower) &&
        !estudiante.usuario.cedula.toLowerCase().includes(searchLower)
      ) {
        return false;
      }
    }

    if (filters.metodo && pago.metodo !== filters.metodo) return false;
    if (filters.moneda && pago.moneda !== filters.moneda) return false;
    if (filters.curso && pago.curso_id !== parseInt(filters.curso)) return false;

    return true;
  });

  // Componentes reutilizables
  const MetodoIcon = ({ metodo }) => {
    switch (metodo) {
      case 'pago movil': return <TransferIcon fontSize="small" />;
      case 'efectivo': return <AttachMoneyIcon fontSize="small" />;
      case 'divisas': return <WalletIcon fontSize="small" />;
      default: return <AttachMoneyIcon fontSize="small" />;
    }
  };

  const EstadoChip = ({ estado }) => (
    <Chip
      size={isMobile ? "small" : "medium"}
      label={estado === 'completado' ? 'Completado' : 'Pendiente'}
      color={estado === 'completado' ? 'success' : 'warning'}
      icon={estado === 'completado' ? <CheckCircleIcon /> : <PendingIcon />}
    />
  );

  // Renderizado condicional para móviles
  const MobilePagoCard = ({ pago }) => {
    const estudiante = getEstudiante(pago.estudiante_id);
    const curso = getCurso(pago.curso_id);

    return (
      <Card sx={{ mb: 2, borderRadius: '12px' }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar sx={{ bgcolor: 'rgb(60, 164, 156)', width: 40, height: 40 }}>
                <PersonIcon fontSize="small" />
              </Avatar>
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">
                  {estudiante?.usuario.nombre}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {estudiante?.usuario.cedula}
                </Typography>
              </Box>
            </Box>
            <EstadoChip estado={pago.estado} />
          </Box>

          <Divider sx={{ my: 1 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">
              <SchoolIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
              {curso.nombre}
            </Typography>
            <Typography variant="body2" fontWeight="bold">
              {pago.moneda === 'USD' ? '$' : 'Bs'} {pago.monto}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Chip
              icon={<MetodoIcon metodo={pago.metodo} />}
              label={pago.metodo.charAt(0).toUpperCase() + pago.metodo.slice(1)}
              size="small"
              variant="outlined"
            />
            <Typography variant="caption" fontFamily="monospace">
              {pago.referencia}
            </Typography>
          </Box>

          <Typography variant="caption" display="block" color="text.secondary" mt={1}>
            {pago.fecha}
          </Typography>
        </CardContent>

        <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
          <Tooltip title="Editar">
            <IconButton size="small" onClick={() => handleEditPago(pago)}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Eliminar">
            <IconButton size="small" onClick={() => handleDeletePago(pago.id)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </CardActions>
      </Card>
    );
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* AppBar */}
      <AppBar position="fixed" sx={{ backgroundColor: 'rgb(71, 77, 94)' }}>
        <Toolbar>
          {isMobile && (
            <IconButton
              edge="start"
              color="inherit"
              onClick={() => setOpenMobileFilters(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <ReceiptIcon sx={{ mr: 1 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Pagos Estudiantes
          </Typography>

          {!isMobile && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleNewPago}
              sx={{
                backgroundColor: 'rgb(60, 164, 156)',
                '&:hover': { backgroundColor: 'rgb(50, 154, 146)' }
              }}
            >
              Nuevo Pago
            </Button>
          )}
        </Toolbar>
      </AppBar>

      {/* Filtros móviles */}
      <Drawer
        anchor="left"
        open={openMobileFilters}
        onClose={() => setOpenMobileFilters(false)}
        PaperProps={{ sx: { width: '280px' } }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Filtros</Typography>
            <IconButton onClick={() => setOpenMobileFilters(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <TextField
            fullWidth
            label="Buscar"
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: <SearchIcon fontSize="small" />
            }}
          />

          

          <FormControl fullWidth size="small" sx={{ mb: 2 }}>
            <InputLabel>Método</InputLabel>
            <Select
              value={filters.metodo}
              onChange={(e) => setFilters({ ...filters, metodo: e.target.value })}
              label="Método"
            >
              <MenuItem value="">Todos</MenuItem>
              <MenuItem value="pago movil">Pago Movil</MenuItem>
              <MenuItem value="efectivo">Efectivo</MenuItem>
              <MenuItem value="divisas">Divisas</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth size="small" sx={{ mb: 2 }}>
            <InputLabel>Moneda</InputLabel>
            <Select
              value={filters.moneda}
              onChange={(e) => setFilters({ ...filters, moneda: e.target.value })}
              label="Moneda"
            >
              <MenuItem value="">Todas</MenuItem>
              <MenuItem value="USD">USD</MenuItem>
              <MenuItem value="BS">Bolívares</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth size="small">
            <InputLabel>Curso</InputLabel>
            <Select
              value={filters.curso}
              onChange={(e) => setFilters({ ...filters, curso: e.target.value })}
              label="Curso"
            >
              <MenuItem value="">Todos</MenuItem>
              {cursos?.map(curso => (
                <MenuItem key={curso.id} value={curso.id}>{curso.nombre}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Drawer>

      {/* Contenido principal */}
      <Box component="main" sx={{
        flexGrow: 1,
        p: 3,
        mt: { xs: '56px', sm: '64px' },
        mb: { xs: '56px', sm: 0 }
      }}>
        <Container maxWidth={isTablet ? 'md' : 'lg'} disableGutters>
          {/* Barra superior */}
          <Box sx={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: isMobile ? 'flex-start' : 'center',
            mb: 3,
            gap: 2
          }}>
            <Typography variant="h5" fontWeight="bold" color="rgb(71, 77, 94)">
              Registro de Pagos
            </Typography>

            {isMobile && (
              <Button
                fullWidth
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleNewPago}
                sx={{ backgroundColor: 'rgb(60, 164, 156)' }}
              >
                Nuevo Pago
              </Button>
            )}

            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField
                  placeholder="Buscar..."
                  variant="outlined"
                  size="small"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  sx={{ minWidth: 250 }}
                  InputProps={{
                    startAdornment: <SearchIcon fontSize="small" />
                  }}
                />

                <Button
                  variant="outlined"
                  startIcon={<FilterIcon />}
                  onClick={() => setOpenMobileFilters(true)}
                >
                  Filtros
                </Button>
              </Box>
            )}
          </Box>

          {/* Pestañas */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
            <Tabs
              value={tabValue}
              onChange={(e, newValue) => setTabValue(newValue)}
              variant={isMobile ? 'scrollable' : 'standard'}
              scrollButtons="auto"
              allowScrollButtonsMobile
            >
              <Tab
                label={isMobile ? "Todos" : "Todos los pagos"}
                value="todos"
                icon={<Badge badgeContent={pagos?.length} color="primary" sx={{
                  '& .MuiBadge-badge': {
                    right: -5,
                    top: 5
                  }
                }} />}
                iconPosition="end"
                sx={{ minHeight: 48 }}
              />
              <Tab
                label={isMobile ? "Completados" : "Pagos completados"}
                value="completado"
                icon={<CheckCircleIcon color="success" fontSize="small" />}
                sx={{ minHeight: 48 }}
              />
              <Tab
                label={isMobile ? "Pendientes" : "Pagos pendientes"}
                value="pendiente"
                icon={<PendingIcon color="warning" fontSize="small" />}
                sx={{ minHeight: 48 }}
              />
            </Tabs>
          </Box>

          {/* Lista de pagos */}
          {isMobile ? (
            <Box>
              {filteredPagos?.length > 0 ? (
                filteredPagos?.map(pago => <MobilePagoCard key={pago.id} pago={pago} />)
              ) : (
                <Box sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '200px',
                  textAlign: 'center'
                }}>
                  <SearchIcon sx={{ fontSize: 40, color: 'text.disabled', mb: 1 }} />
                  <Typography color="text.secondary">
                    No se encontraron pagos con los filtros seleccionados
                  </Typography>
                </Box>
              )}
            </Box>
          ) : (
            <TableContainer component={Paper} sx={{ borderRadius: '12px' }}>
              <Table size={isTablet ? "small" : "medium"}>
                <TableHead sx={{ backgroundColor: 'rgb(71, 77, 94)' }}>
                  <TableRow>
                    <TableCell sx={{ color: 'white' }}>Estudiante</TableCell>
                    <TableCell sx={{ color: 'white' }}>Curso</TableCell>
                    <TableCell sx={{ color: 'white' }} align="right">Monto</TableCell>
                    <TableCell sx={{ color: 'white' }}>Método</TableCell>
                    <TableCell sx={{ color: 'white' }}>Referencia</TableCell>
                    {!isTablet && <TableCell sx={{ color: 'white' }}>Fecha</TableCell>}
                    <TableCell sx={{ color: 'white' }}>Estado</TableCell>
                    <TableCell sx={{ color: 'white' }}>Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredPagos?.length > 0 ? (
                    filteredPagos?.map((pago) => {
                      const estudiante = getEstudiante(pago.id_estudiante);
                      const curso = getCurso(pago.curso_id);


                      return (
                        <TableRow key={pago.id} hover>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Avatar sx={{
                                bgcolor: 'rgb(60, 164, 156)',
                                width: isTablet ? 32 : 40,
                                height: isTablet ? 32 : 40
                              }}>
                                <PersonIcon fontSize={isTablet ? "small" : "medium"} />
                              </Avatar>
                              <Box>
                                <Typography variant="body2" fontWeight="bold">
                                  {estudiante?.usuario.nombre}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {estudiante?.usuario.cedula}
                                </Typography>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <SchoolIcon fontSize="small" color="primary" />
                              <Typography variant="body2">
                                {isTablet ? curso?.nombre.substring(0, 15) + (curso?.nombre.length > 15 ? '...' : '') : curso?.nombre}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell align="right">
                            <Typography fontWeight="bold">
                              {pago.moneda === 'USD' ? '$' : 'Bs'} {pago.monto}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {pago.moneda}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={<MetodoIcon metodo={pago.metodo} />}
                              label={pago.metodo.charAt(0).toUpperCase() + pago.metodo.slice(1)}
                              size={isTablet ? "small" : "medium"}
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" fontFamily="monospace">
                              {isTablet ? pago.referencia.substring(0, 8) + '...' : pago.referencia}
                            </Typography>
                          </TableCell>
                          {!isTablet && (
                            <TableCell>
                              <Typography variant="body2">{pago.fecha.split('T')[0]}</Typography>
                            </TableCell>
                          )}
                          <TableCell>
                            <EstadoChip estado={pago.estado} />
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', gap: 0.5 }}>
                              <Tooltip title="Editar">
                                <IconButton
                                  size="small"
                                  onClick={() => handleEditPago(pago)}
                                  sx={{ color: 'rgb(60, 164, 156)' }}
                                >
                                  <EditIcon fontSize={isTablet ? "small" : "medium"} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Eliminar">
                                <IconButton
                                  size="small"
                                  onClick={() => handleDeletePago(pago.id)}
                                  sx={{ color: 'rgb(71, 77, 94)' }}
                                >
                                  <DeleteIcon fontSize={isTablet ? "small" : "medium"} />
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell colSpan={isTablet ? 7 : 8} align="center" sx={{ py: 4 }}>
                        <Box sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center'
                        }}>
                          <SearchIcon sx={{ fontSize: 40, color: 'text.disabled', mb: 1 }} />
                          <Typography color="text.secondary">
                            No se encontraron pagos con los filtros seleccionados
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Container>
      </Box>

      {/* Diálogo para agregar/editar pago */}
      <Dialog
        fullScreen={isMobile}
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: isMobile ? 0 : '12px',
            overflowY: 'visible' // Para que los select no se corten
          }
        }}
      >
        {isMobile && (
          <AppBar position="sticky" sx={{ backgroundColor: 'rgb(71, 77, 94)' }}>
            <Toolbar>
              <IconButton
                edge="start"
                color="inherit"
                onClick={() => setOpenDialog(false)}
                aria-label="close"
              >
                <ArrowBackIcon />
              </IconButton>
              <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
                {isEditing ? 'Editar Pago' : 'Nuevo Pago'}
              </Typography>
            </Toolbar>
          </AppBar>
        )}

        {!isMobile && (
          <DialogTitle sx={{
            backgroundColor: 'rgb(71, 77, 94)',
            color: 'white',
            fontWeight: 'bold'
          }}>
            {isEditing ? 'Editar Pago' : 'Registrar Nuevo Pago'}
          </DialogTitle>
        )}

        <DialogContent dividers sx={{
          overflowY: 'visible',
          p: isMobile ? 2 : 3
        }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                <InputLabel>Estudiante</InputLabel>
                <Select
                  name="id_estudiante"
                  value={currentPago.id_estudiante}
                  onChange={handleInputChange}
                  label="Estudiante"
                  required
                >
                  {estudiantes?.map(estudiante => (
                    <MenuItem key={estudiante.usuario_id} value={estudiante.usuario_id}>
                      {estudiante.usuario.nombre} ({estudiante.usuario.cedula})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                <InputLabel>Curso</InputLabel>
                <Select
                  name="curso_id"
                  value={currentPago.curso_id}
                  onChange={handleInputChange}
                  label="Curso"
                  required
                >
                  {cursos?.map(curso => (
                    <MenuItem key={curso.id} value={curso.id}>
                      {curso.nombre} ({curso.precio} USD)
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Monto"
                name="monto"
                type="number"
                value={currentPago.monto}
                onChange={handleInputChange}
                size={isMobile ? "small" : "medium"}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AttachMoneyIcon fontSize={isMobile ? "small" : "medium"} />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                <InputLabel>Moneda</InputLabel>
                <Select
                  name="moneda"
                  value={currentPago.moneda}
                  onChange={handleInputChange}
                  label="Moneda"
                  required
                >
                  <MenuItem value="USD">USD</MenuItem>
                  <MenuItem value="BS">Bolívares</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                <InputLabel>Método de pago</InputLabel>
                <Select
                  name="metodo"
                  value={currentPago.metodo}
                  onChange={handleInputChange}
                  label="Método de pago"
                  required
                >
                  <MenuItem value="pago movil">Pago Movil</MenuItem>
                  <MenuItem value="efectivo">Efectivo</MenuItem>
                  <MenuItem value="divisas">Divisa</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Referencia"
                name="referencia"
                value={currentPago.referencia}
                onChange={handleInputChange}
                size={isMobile ? "small" : "medium"}
                required
                placeholder="N° de transferencia, código, etc."
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Fecha"
                name="fecha"
                type="date"
                value={currentPago.fecha.split('T')[0]} // Formato YYYY-MM-DD
                onChange={handleInputChange}
                size={isMobile ? "small" : "medium"}
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                <InputLabel>Estado</InputLabel>
                <Select
                  name="estado"
                  value={currentPago.estado}
                  onChange={handleInputChange}
                  label="Estado"
                  required
                >
                  <MenuItem value="completado">Completado</MenuItem>
                  <MenuItem value="pendiente">Pendiente</MenuItem>
                </Select>
              </FormControl>
            </Grid>


          </Grid>
        </DialogContent>

        <DialogActions sx={{
          p: isMobile ? 2 : 3,
          borderTop: '1px solid rgba(0, 0, 0, 0.12)'
        }}>
          <Button
            onClick={() => setOpenDialog(false)}
            size={isMobile ? "small" : "medium"}
            sx={{
              color: 'rgb(71, 77, 94)',
              fontWeight: 'bold'
            }}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSavePago}
            variant="contained"
            size={isMobile ? "small" : "medium"}
            sx={{
              backgroundColor: 'rgb(60, 164, 156)',
              color: 'white',
              fontWeight: 'bold',
              '&:hover': {
                backgroundColor: 'rgb(50, 154, 146)'
              }
            }}
          >
            {isEditing ? 'Actualizar' : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Payments;