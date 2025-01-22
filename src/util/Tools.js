export const scrollTo = (id) => {
    const offset = 80;
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        const elementPosition = element.offsetTop - offset; // Ajuste del offset
        window.scrollTo({ top: elementPosition, behavior: 'smooth' });
      }
    }
  };