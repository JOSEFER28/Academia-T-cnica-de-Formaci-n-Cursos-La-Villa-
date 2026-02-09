import { useState } from 'react';
import { 
  ComputerDesktopIcon, 
  ChartBarIcon, 
  LanguageIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

import { useGetCourses } from '../../hooks/useCourse'

const CursosSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  /*const cursos = [

    {
      icon: <ComputerDesktopIcon className="h-10 w-10 text-blue-600" />,
      title: "Programación Web",
      description: "Aprende a crear sitios y aplicaciones web modernas con las últimas tecnologías.",
    },
    {
      icon: <ChartBarIcon className="h-10 w-10 text-blue-600" />,
      title: "Ofimática Profesional",
      description: "Domina herramientas como Word, Excel y PowerPoint con certificación oficial.",
    },
    {
      icon: <LanguageIcon className="h-10 w-10 text-blue-600" />,
      title: "Idiomas Extranjeros",
      description: "Cursos de inglés, francés y más con profesores nativos y certificación internacional.",
    },
    {
      icon: <ComputerDesktopIcon className="h-10 w-10 text-blue-600" />,
      title: "Diseño Gráfico",
      description: "Aprende Photoshop, Illustrator y diseño UI/UX desde cero.",
    },
    {
      icon: <ChartBarIcon className="h-10 w-10 text-blue-600" />,
      title: "Marketing Digital",
      description: "Estrategias efectivas para redes sociales y publicidad online.",
    }
  ];*/
  const { data: cursos } = useGetCourses();
 
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === cursos?.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? cursos?.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="cursos" className="container mx-auto px-4 py-16 relative">
      <h3 className="text-3xl font-bold text-blue-600 mb-12 text-center">Nuestros Cursos</h3>
      
      <div className="relative overflow-hidden">
        {/* Carrusel Container */}
        <div 
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {cursos?.map((curso, index) => (
            <div 
              key={index}
              className="w-full flex-shrink-0 px-4"
            >
              <div className="bg-white border-t-4 border-green-400 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow p-6 flex flex-col items-center text-center">
                <div className="bg-blue-100 p-4 rounded-full mb-4">
                    <AcademicCapIcon className="h-10 w-10 text-blue-600" />
                  
                </div>
                <h4 className="text-xl font-semibold text-blue-800 mb-3">{curso.nombre}</h4>
                <p className="text-gray-600 mb-4">{curso.descripcion}</p>
                <button className="text-green-500 hover:text-green-600 font-medium">
                  Más información →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 z-10 ml-4"
        aria-label="Previous course"
      >
        <ChevronLeftIcon className="h-6 w-6 text-blue-600" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 z-10 mr-4"
        aria-label="Next course"
      >
        <ChevronRightIcon className="h-6 w-6 text-blue-600" />
      </button>

      {/* Indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {cursos?.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-3 w-3 rounded-full ${currentIndex === index ? 'bg-green-500' : 'bg-gray-300'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default CursosSection;