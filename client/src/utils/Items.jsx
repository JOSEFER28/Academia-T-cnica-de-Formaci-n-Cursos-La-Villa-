import PaidIcon from '@mui/icons-material/Paid';
import GroupIcon from '@mui/icons-material/Group';
import StickyNote2Icon from '@mui/icons-material/StickyNote2';
import GroupsIcon from '@mui/icons-material/Groups';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';


export const adminMenu = [
    {
      text: 'Cursos',
      path: '/cursos',
      icon: <StickyNote2Icon />,
    },
    {
      text: 'Materias',
      path: '/materias',
      icon: <ContentPasteIcon />,
    },
    {
      text: 'Pagos',
      path: '/pagos',
      icon: <PaidIcon />,
    },
    {
      text: 'Docentes',
      path: '/docentes',
      icon: <AssignmentIndIcon />,
    },
    {
      text: 'Usuarios',
      path: '/usuarios',
      icon: <GroupIcon />,
    },
    {
      text: 'Estudiantes',
      path: '/estudiantes',
      icon: <GroupsIcon />,
    },
    {
      text: 'Boletas',
      path: '/boletas',
      icon: <NewspaperIcon />,
    }
  ];

export const docenteMenu = [
    {
      text: 'Notas',
      path: '/notas',
      icon: <StickyNote2Icon />,
    },
    {
      text: 'Asistencias',
      path: '/asistencias',
      icon: <ContentPasteIcon />,
    },
    {
      text: 'Guías',
      path: '/guias',
      icon: <NewspaperIcon />,
    }
  ];

export const estudianteMenu = [
    {
      text: 'Curso',
      path: '/curso',
      icon: <StickyNote2Icon />,
    },
    {
      text: 'Notas',
      path: '/notas',
      icon: <ContentPasteIcon />,
    },
    {
      text: 'Pagos',
      path: '/pagos',
      icon: <PaidIcon />,
    }
  ];