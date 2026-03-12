import React from "react";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <h1 className="font-black text-4xl md:text-5xl text-white text-center">
          Seguimiento de Pacientes
          <span className="block text-indigo-200 text-2xl md:text-3xl mt-2 font-semibold">
            Veterinaria
          </span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
