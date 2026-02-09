import React from 'react';
import { 
  Box, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Avatar, 
  LinearProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Button
} from '@mui/material';
import {
  School as CoursesIcon,
  People as UsersIcon,
  Assessment as StatsIcon,
  MonetizationOn as PaymentsIcon,
  AccessTime as RecentIcon,
  ArrowForward as ArrowIcon
} from '@mui/icons-material';

import { useGetStudents } from "../../hooks/useStudent.js"
import { useGetCourse, useGetCourses } from "../../hooks/useCourse.js"

const Dashboard = () => {
  const { data: courses } = useGetCourses();

  console.log(courses)
  
  const metrics = [
    { title: 'Total Cursos', value: 24, icon: <CoursesIcon />, color: 'rgb(120, 156, 207)' },
    { title: 'Estudiantes', value: 1532, icon: <UsersIcon />, color: 'rgb(60, 68, 116)' }
  ];

  const recentCourses = [
    { id: 1, title: 'Introducción a React', students: 45, progress: 80 },
    { id: 2, title: 'Diseño UX/UI Avanzado', students: 32, progress: 65 },
    { id: 3, title: 'JavaScript Moderno', students: 28, progress: 90 },
    { id: 4, title: 'Node.js Backend', students: 18, progress: 40 }
  ];

  const recentStudents = [
    { id: 1, name: 'María González', email: 'maria@example.com', course: 'React' },
    { id: 2, name: 'Carlos Pérez', email: 'carlos@example.com', course: 'Diseño UX' },
    { id: 3, name: 'Ana Rodríguez', email: 'ana@example.com', course: 'JavaScript' },
    { id: 4, name: 'Luisa Martínez', email: 'luisa@example.com', course: 'Node.js' }
  ];

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Sección de Métricas */}
      <Typography variant="h5" gutterBottom sx={{ 
        color: 'rgb(60, 68, 116)',
        fontWeight: 'bold',
        mb: 3
      }}>
        Resumen General
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metrics.map((metric, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ 
              backgroundColor: metric.color,
              color: 'white',
              height: '100%',
              boxShadow: 3
            }}>
              <CardContent>
                <Box sx={{ 
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <Avatar sx={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    color: 'white'
                  }}>
                    {metric.icon}
                  </Avatar>
                  <Typography variant="h4" component="div">
                    {metric.value}
                  </Typography>
                </Box>
                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                  {metric.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Sección de Cursos Recientes */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ boxShadow: 3 }}>
            <CardContent>
              <Box sx={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2
              }}>
                <Typography variant="h6" sx={{ 
                  color: 'rgb(60, 68, 116)',
                  fontWeight: 'bold'
                }}>
                  <RecentIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                  Cursos Recientes
                </Typography>
                <Button 
                  endIcon={<ArrowIcon />}
                  sx={{ color: 'rgb(120, 156, 207)' }}
                >
                  Ver todos
                </Button>
              </Box>
              
              <List>
                {recentCourses.map((course) => (
                  <React.Fragment key={course.id}>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ backgroundColor: 'rgb(120, 156, 207)' }}>
                          <CoursesIcon />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={course.title}
                        secondary={`${course.students} estudiantes`}
                      />
                      <Box sx={{ width: '150px' }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={course.progress} 
                          sx={{ 
                            height: 8,
                            borderRadius: 5,
                            backgroundColor: 'rgba(120, 156, 207, 0.2)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: 'rgb(60, 68, 116)'
                            }
                          }}
                        />
                        <Typography variant="caption" sx={{ 
                          display: 'block', 
                          textAlign: 'right',
                          color: 'rgb(60, 68, 116)'
                        }}>
                          {course.progress}%
                        </Typography>
                      </Box>
                    </ListItem>
                    <Divider variant="inset" component="li" />
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Sección de Estudiantes Recientes */}
        <Grid item xs={12} md={4}>
          <Card sx={{ boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ 
                color: 'rgb(60, 68, 116)',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center'
              }}>
                <UsersIcon sx={{ mr: 1 }} />
                Nuevos Estudiantes
              </Typography>
              
              <List>
                {recentStudents.map((student) => (
                  <React.Fragment key={student.id}>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ backgroundColor: 'rgb(120, 156, 207)' }}>
                          {student.name.charAt(0)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={student.name}
                        secondary={
                          <>
                            <Typography
                              component="span"
                              variant="body2"
                              display="block"
                            >
                              {student.email}
                            </Typography>
                            <Typography
                              component="span"
                              variant="body2"
                              sx={{ color: 'rgb(120, 156, 207)' }}
                            >
                              Curso: {student.course}
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                    <Divider variant="inset" component="li" />
                  </React.Fragment>
                ))}
              </List>
              
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                <Button 
                  endIcon={<ArrowIcon />}
                  sx={{ color: 'rgb(120, 156, 207)' }}
                >
                  Ver todos
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;