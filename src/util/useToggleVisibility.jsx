import { useState } from 'react';

const useToggleVisibility = () => {
  const [visibleElements, setVisibleElements] = useState({});

  const toggleVisibility = (id) => {
    setVisibleElements((prev) => ({
      ...prev,
      [id]: !prev[id], // Alterna el estado de visibilidad del ID específico
    }));
  };

  const isVisible = (id) => !!visibleElements[id]; // Devuelve si el elemento está visible

  return { toggleVisibility, isVisible };
};

export default useToggleVisibility;