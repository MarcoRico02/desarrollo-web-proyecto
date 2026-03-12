import Header from "./components/Header";
import ListadoPacientes from "./components/ListadoPacientes";
import Formulario from "./components/Formulario";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const [pacientes, setPacientes] = useState([]);
  const [pacienteEditando, setPacienteEditando] = useState(null);
  const [busqueda, setBusqueda] = useState("");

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
    setPacientes(pacientes.filter(p => p.id !== id));
    toast.info("Paciente eliminado");
  };

  const pacientesFiltrados = pacientes.filter(p => 
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.propietario.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <Header />
      <div className="flex">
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

      <ToastContainer />
    </>
  );
}

export default App;
