import { useState } from 'react';
import {
  
  CheckCircleIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  Bars3Icon,
  XMarkIcon,
 
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

import CursosSection from '../../components/Slider/Slider';

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header/Navbar */}
      <div className="bg-blue-600 text-white shadow-md position-fixed top-0 left-0 w-full z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Cursos La Villa</h1>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-6">
              <a href="#cursos" className="hover:text-green-400 transition-colors py-2 font-medium">Cursos</a>
              <a href="#beneficios" className="hover:text-green-400 transition-colors py-2 font-medium">Beneficios</a>
              <a href="#contacto" className="hover:text-green-400 transition-colors py-2 font-medium">Contacto</a>
              <Link to={"/login"}  className="text-white bg-green-500 hover:bg-green-600 px-4 py-2  rounded-lg transition-colors">Login</Link>
              <Link to={"/inscripciones"}  className="text-green-600 bg-white hover:bg-green-600 hover:text-white px-4 py-2  rounded-lg transition-colors">Inscribete!</Link>
              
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
              <a 
                href="#cursos" 
                className="block hover:text-green-400 transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Cursos
              </a>
              <a 
                href="#beneficios" 
                className="block hover:text-green-400 transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Beneficios
              </a>
              <a 
                href="#contacto"  
                className="block hover:text-green-400 transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contacto
              </a>
              <Link 
                to={"/login"}  
                className="block text-white bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition-colors text-center"
                onClick={() => setMobileMenuOpen(false)}
                >
                  Login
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

      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center px-4 py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Bienvenido a <span className="text-green-400">Cursos La Villa</span>
          </h2>
          <p className="text-lg md:text-xl mb-8 font-light">
            Formación de calidad para tu futuro profesional. Descubre nuestros cursos y potencia tus habilidades.
          </p>
          <a
            href="#cursos"
            className="inline-block bg-green-400 hover:bg-green-500 text-white px-8 py-3 rounded-lg shadow-lg transition-all font-semibold"
          >
            Ver Cursos
          </a>
        </div>
      </section>

      {/* Cursos Section */}
      <CursosSection />

      {/* Features Section */}

      {/* Beneficios Section */}
      <section id="beneficios" className="bg-blue-50 py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-blue-600 mb-12 text-center">¿Por qué elegirnos?</h3>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Profesores certificados con +5 años de experiencia</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Plataforma virtual disponible 24/7</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Certificados con validez internacional</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Grupos reducidos para atención personalizada</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Flexibilidad de horarios y modalidades</span>
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <span>Bolsa de trabajo exclusiva para egresados</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-blue-600 mb-12 text-center">Contáctanos</h3>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-white p-8 rounded-lg shadow-lg ">
            <h4 className="text-xl font-semibold text-blue-800 mb-6">Información de contacto</h4>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <EnvelopeIcon className="h-6 w-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">Correo electrónico</p>
                  <p className="text-gray-800">Joseenma2019@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <PhoneIcon className="h-6 w-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
                
                <div>
                  <p className="text-sm text-gray-500">Teléfono</p>
                  <p className="text-gray-800">+58 412-7708704</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPinIcon className="h-6 w-6 text-green-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500">Dirección</p>
                  <p className="text-gray-800">Biblioteca pública Ezequiel Zamora, Calle Miranda cruce con doctor Manso, Casa n1</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <h5 className="text-lg font-medium text-blue-800 mb-4">Síguenos en redes sociales</h5>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/people/Cursos-La-Villa/100076693928697/" className="text-blue-600 hover:text-blue-800">
                 Facebook
                </a>
                <a href="https://www.instagram.com/cursoslavilla?igsh=MW5mMXZ5NmEyYW82Yw==" className="text-blue-600 hover:text-blue-800">
                  Instagram
                </a>
                  
               
                
                
              </div>
            </div>
          </div>
          
          
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-8 mt-auto">
        <div className="container mx-auto px-4">
          
          
          <div className="border-t mt-8 pt-6 text-center text-sm opacity-80">
            © {new Date().getFullYear()} Cursos La Villa. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;