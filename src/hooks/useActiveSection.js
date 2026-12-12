import { useEffect, useState } from 'react';

/**
 * Tracks which section ID is currently active in the viewport.
 * Uses bounding-rect positions so tall sections (like multi-showcase Projects)
 * remain reliably active regardless of viewport height.
 * @param {string[]} sectionIds
 * @returns {string} activeSectionId
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const getElements = () =>
      sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const updateActive = () => {
      const elements = getElements();
      if (elements.length === 0) return;

      const anchorY = Math.min(180, window.innerHeight * 0.28);
      let currentId = elements[0].id;

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentId = el.id;
        }
      }

      // Activate the last section when scrolled to the bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        currentId = elements[elements.length - 1].id;
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId));
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [sectionIds]);

  return activeId;
}
