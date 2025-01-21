import { useState, useMemo } from 'react';


const getUniqueTechnologies = (projects) => {
  const allTechnologies = projects.flatMap((project) => project.toolsIcons);
  return [...new Set(allTechnologies)]; // Filtra tecnologías únicas
};

const useFilteredProjects = (projects) => {
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTechnologies, setSelectedTechnologies] = useState([]);

  const uniqueTechnologies = useMemo(() => getUniqueTechnologies(projects), [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'all' || project.categories.includes(activeCategory);
      const matchesSearch =
        project.name.toLowerCase().includes(searchQuery) ||
        project.toolsIcons.some((tool) => tool.toLowerCase().includes(searchQuery));
      const matchesTechnologies =
        selectedTechnologies.length === 0 ||
        selectedTechnologies.every((tech) => project.toolsIcons.includes(tech));

      return matchesCategory && matchesSearch && matchesTechnologies;
    });
  }, [projects, activeCategory, searchQuery, selectedTechnologies]);

  return {
    filteredProjects,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    selectedTechnologies,
    setSelectedTechnologies,
    uniqueTechnologies,
  };
};

export default useFilteredProjects;
