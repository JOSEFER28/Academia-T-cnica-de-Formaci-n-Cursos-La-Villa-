import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  School as CoursesIcon,
  People as UsersIcon,
  Settings as SettingsIcon,
  Assessment as ReportsIcon
} from '@mui/icons-material';

export const menuItemsAdmin = [

  { text: 'Cursos', icon: <CoursesIcon />, path: '/admin/courses' },
  { text: 'Usuarios', icon: <UsersIcon />, path: '/admin/users' },
  { text: 'Pagos', icon: <ReportsIcon />, path: '/admin/payments' },
  { text: 'Estudiantes', icon: <UsersIcon />, path: '/admin/students' },
  { text: 'Profesores', icon: <UsersIcon />, path: '/admin/profesors' },
];

export const menuItemsProfesor = [
  { text: 'Inicio', icon: <CoursesIcon />, path: '/profesor/' },
  { text: 'Materias', icon: <SettingsIcon />, path: 'materias' },
];

export const menuItemsStudent = [
  { text: 'Inicio', icon: <CoursesIcon />, path: '/estudiante/' },
  { text: 'Pagos', icon: <ReportsIcon />, path: 'payments/' },

]