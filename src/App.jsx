import Header from "./components/Header";
import ListadoPacientes from "./components/ListadoPacientes";
import Formulario from "./components/Formulario";
import AgendarCita from "./components/AgendarCita";
import CalendarioCitas from "./components/CalendarioCitas";
import Tabs from "./components/Tabs";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";

const STORAGE_KEY = 'pacientes';
const CITAS_KEY = 'citas';

function App() {
  const [pacientes, setPacientes] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error al leer localStorage', error);
      return [];
    }
  });
  const [pacienteEditando, setPacienteEditando] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  // IA: Copilot helped structure the state for handling "Undo" functionality

  // IA: Copilot sugirió usar useState con función lazy initializer para localStorage
  // Esto evita leer localStorage en cada render
  const [citas, setCitas] = useState(() => {
    try {
      const stored = localStorage.getItem(CITAS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error al leer citas en localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CITAS_KEY, JSON.stringify(citas));
    } catch (error) {
      console.error('Error al guardar citas en localStorage', error);
    }
  }, [citas]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pacientes));
    } catch (error) {
      console.error('Error al guardar en localStorage', error);
    }
  }, [pacientes]);

  const agregarPaciente = (paciente) => {
    if (pacienteEditando) {
      setPacientes(pacientes.map(p => 
        p.id === pacienteEditando.id ? { ...paciente, id: pacienteEditando.id } : p
      ));
      setPacienteEditando(null);
      toast.success("Paciente actualizado con éxito");
    } else {
      setPacientes([...pacientes, { ...paciente, id: Date.now() }]);
      toast.success("Paciente creado con éxito");
    }
  };

  const eliminarPaciente = (id) => {
    const pacienteAEliminar = pacientes.find(p => p.id === id);
    
    setPacientes(pacientes.filter(p => p.id !== id));
    
    // IA: Copilot sugirió usar toast con timer para la funcionalidad "Deshacer"
    // Mostramos un toast que dura 5 segundos con opción de deshacer
    const undoTimer = setTimeout(() => {
      // Timer expired, paciente permanently deleted
    }, 5000);

    toast.info(
      <div className="flex items-center justify-between gap-4">
        <span>Paciente eliminado</span>
        <button 
          onClick={() => {
            clearTimeout(undoTimer);
            if (pacienteAEliminar) {
              setPacientes([...pacientes.filter(p => p.id !== id), pacienteAEliminar]);
              toast.success("Paciente restaurado");
            }
          }}
          className="bg-white text-indigo-600 px-3 py-1 rounded-lg font-semibold text-sm hover:bg-indigo-50 transition-colors shadow-sm"
        >
          Deshacer
        </button>
      </div>,
      {
        autoClose: 5000,
        closeOnClick: false,
      }
    );
  };

  const agregarCita = (cita) => {
    setCitas([...citas, cita]);
  };

  const eliminarCita = (id) => {
    setCitas(citas.filter(c => c.id !== id));
    toast.info("Cita cancelada");
  };

  const pacientesFiltrados = pacientes.filter(p => 
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.propietario.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  const tabs = [
    {
      id: "pacientes",
      label: "Pacientes",
      icon: "🐾",
      count: pacientes.length,
      content: (
        <div className="flex flex-col lg:flex-row">
          <Formulario 
            pacientes={pacientes} 
            setPacientes={setPacientes} 
            pacienteEditando={pacienteEditando}
            setPacienteEditando={setPacienteEditando}
            agregarPaciente={agregarPaciente}
          />
          <ListadoPacientes 
            pacientes={pacientesFiltrados}
            setBusqueda={setBusqueda}
            busqueda={busqueda}
            setPacienteEditando={setPacienteEditando}
            eliminarPaciente={eliminarPaciente}
          />
        </div>
      )
    },
    {
      id: "citas",
      label: "Citas",
      icon: "📅",
      count: citas.length,
      content: (
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto pb-8">
          <AgendarCita 
            pacientes={pacientes}
            agregarCita={agregarCita}
            citas={citas}
          />
          <CalendarioCitas 
            citas={citas}
            eliminarCita={eliminarCita}
          />
        </div>
      )
    }
  ];

  return (
    <>
      <Header />
      <div className="container mx-auto px-4">
        <Tabs tabs={tabs} defaultTab={0} />
      </div>
      <ToastContainer />
    </>
  );
}

export default App;
