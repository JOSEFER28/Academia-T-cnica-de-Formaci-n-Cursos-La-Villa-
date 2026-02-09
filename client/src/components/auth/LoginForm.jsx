import React, { useState } from 'react';
import { Link } from "react-router-dom"
import {
  Container,
  Box,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  IconButton,
  Button,
  MenuItem,
  Checkbox,
  CircularProgress,
  FormControlLabel,

  Select,
  Divider
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';

import useLogin from '../../hooks/useLogin';
import useAuthStore from '../../store/useAuthStore';

import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';




const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { formik } = useLogin();
  const { error, isLoading } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  

  







  return (
    <div>
      <div className="bg-blue-600 text-white shadow-md position-fixed top-0 left-0 w-full z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Cursos La Villa</h1>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-6">
              <Link to={'/'} className='"hover:text-green-400 transition-colors py-2 font-medium'>Inicio</Link>

              <Link to={"/inscripciones"} className="text-green-600 bg-white hover:bg-green-600 hover:text-white px-4 py-2  rounded-lg transition-colors">Inscribete!</Link>

            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-white focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-8 w-8" />
              ) : (
                <Bars3Icon className="h-8 w-8" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <Link
                to="/"
                className="block hover:text-green-400 transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inicio
              </Link>
              
              
              <Link
                to={"/inscripciones"}
                className="block text-green-600 bg-white hover:bg-green-600 hover:text-white px-4 py-2 rounded-lg transition-colors text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inscribete!
              </Link>
            </div>
          )}
        </div>
      </div>
    <Container maxWidth="sm">
      
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: 3,
          boxShadow: 3,
          borderRadius: 2
        }}
      >

        <Box
          component="img"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxtBUNmXyCMjqPj1ZDrTSf6yUj0gYkONy5ew&s" // Cambia por la ruta de tu logo
          alt="Logo de la empresa"
          sx={{
            height: 150,
            mb: 2
          }}
        />

        <Typography component="h1" variant="h5" sx={{ mb: 2, color: "#000076" }}>
          Iniciar sesión
        </Typography>

        <Box component="form" onSubmit={formik.handleSubmit} sx={{ mt: 1, width: '100%' }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Correo electrónico"
            name="email"
            autoComplete="email"
            autoFocus
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />

          <FormControl fullWidth variant="outlined" margin="normal" required>
            <InputLabel htmlFor="password">Contraseña</InputLabel>
            <OutlinedInput
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="Contraseña"
            />
            {formik.touched.password && formik.errors.password && (
              <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
                {formik.errors.password}
              </Typography>
            )}
          </FormControl>





          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>


          </Box>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              backgroundColor: '#000076',
              '&:hover': {
                backgroundColor: '#0000A0',
              }
            }}
          >
            Iniciar sesión
          </Button>

          {isLoading && (
            <div>
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <CircularProgress />

              </Box>
            </div>

          )}

          {error && (
            <Typography variant="body2" color="error" sx={{ mt: 1, textAlign: 'center' }}>
              {error}
            </Typography>
          )}





          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>

          </Box>
        </Box>
      </Box>
    </Container>
    </div>
  );
};

export default LoginForm;