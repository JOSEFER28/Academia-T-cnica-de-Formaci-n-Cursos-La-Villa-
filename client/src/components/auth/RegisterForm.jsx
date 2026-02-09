import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
    Checkbox,
    FormControlLabel,
    Grid,
    Divider
} from '@mui/material';
import {
    Visibility,
    VisibilityOff,
} from "@mui/icons-material";

import useRegister from '../../hooks/useRegister';



const RegisterForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const { formik } = useRegister()

  

    return (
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
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxtBUNmXyCMjqPj1ZDrTSf6yUj0gYkONy5ew&s"
                    alt="Logo"
                    sx={{ height: 150, mb: 2 }}
                />
                <Typography component="h1" variant="h5" sx={{ mb: 2, color: "#000076"  }}>
                    Crear cuenta
                </Typography>




                <Box component="form" onSubmit={formik.handleSubmit} sx={{ mt: 1, width: '100%' }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                autoComplete="given-name"
                                name="firstName"
                                required
                                fullWidth
                                id="firstName"
                                label="Nombre"
                                autoFocus
                                value={formik.values.firstName}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.firstName && Boolean(formik.errors.firstName)}
                                helperText={formik.touched.firstName && formik.errors.firstName}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                required
                                fullWidth
                                id="lastName"
                                label="Apellido"
                                name="lastName"
                                autoComplete="family-name"
                                value={formik.values.lastName}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.lastName && Boolean(formik.errors.lastName)}
                                helperText={formik.touched.lastName && formik.errors.lastName}
                            />
                        </Grid>
                    </Grid>

                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="email"
                        label="Correo electrónico"
                        name="email"
                        autoComplete="email"
                        type="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.email && Boolean(formik.errors.email)}
                        helperText={formik.touched.email && formik.errors.email}
                        sx={{ mt: 2 }}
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

                    <FormControl fullWidth variant="outlined" margin="normal" required>
                        <InputLabel htmlFor="confirmPassword">Confirmar Contraseña</InputLabel>
                        <OutlinedInput
                            id="confirmPassword"
                            name="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={formik.values.confirmPassword}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        edge="end"
                                    >
                                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            }
                            label="Confirmar Contraseña"
                        />
                        {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                            <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
                                {formik.errors.confirmPassword}
                            </Typography>
                        )}
                    </FormControl>

                    <FormControlLabel
                        control={
                            <Checkbox
                                name="acceptTerms"
                                color="primary"
                                checked={formik.values.acceptTerms}
                                onChange={formik.handleChange}
                            />
                        }
                        label={
                            <Typography variant="body2">
                                Acepto los {' '}
                                <Link href="#" underline="hover">
                                    Términos y Condiciones
                                </Link>
                            </Typography>
                        }
                        sx={{ mt: 1 }}
                    />
                    {formik.touched.acceptTerms && formik.errors.acceptTerms && (
                        <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
                            {formik.errors.acceptTerms}
                        </Typography>
                    )}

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
                        disabled={!formik.values.acceptTerms || !formik.isValid}
                    >
                        Registrarse
                    </Button>

                    <Divider sx={{ my: 2 }}>o</Divider>

                    

                    <Grid container justifyContent="flex-end" sx={{ mt: 2 }}>
                        <Grid item>
                            <Typography variant="body2">
                                ¿Ya tienes una cuenta? {' '}
                                <Link to="/">
                                    Inicia sesión
                                </Link>
                            </Typography>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </Container>
    );
};

export default RegisterForm;