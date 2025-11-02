'use client';

import { useEffect, useRef } from 'react';

export function usePanScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isPanningRef = useRef(false);
  const isHKeyPressedRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const scrollTopRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Check for 'h' key (both English and Russian 'р')
      if (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р') {
        isHKeyPressedRef.current = true;
        container.style.cursor = 'grab';
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р') {
        isHKeyPressedRef.current = false;
        isPanningRef.current = false;
        container.style.cursor = '';
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      // Middle mouse button (wheel click) or H key + left button
      if (e.button === 1 || (e.button === 0 && isHKeyPressedRef.current)) {
        e.preventDefault();
        isPanningRef.current = true;
        container.style.cursor = 'grabbing';
        startXRef.current = e.pageX - container.offsetLeft;
        startYRef.current = e.pageY - container.offsetTop;
        scrollLeftRef.current = container.scrollLeft;
        scrollTopRef.current = container.scrollTop;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isPanningRef.current) return;
      e.preventDefault();
      
      const x = e.pageX - container.offsetLeft;
      const y = e.pageY - container.offsetTop;
      const walkX = (x - startXRef.current) * 1.5; // Scroll speed multiplier
      const walkY = (y - startYRef.current) * 1.5;
      
      container.scrollLeft = scrollLeftRef.current - walkX;
      container.scrollTop = scrollTopRef.current - walkY;
    };

    const handleMouseUp = () => {
      isPanningRef.current = false;
      container.style.cursor = isHKeyPressedRef.current ? 'grab' : '';
    };

    const handleMouseLeave = () => {
      isPanningRef.current = false;
      container.style.cursor = isHKeyPressedRef.current ? 'grab' : '';
    };

    // Prevent default middle mouse button behavior
    const handleAuxClick = (e: MouseEvent) => {
      if (e.button === 1) {
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('auxclick', handleAuxClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseup', handleMouseUp);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('auxclick', handleAuxClick);
    };
  }, []);

  return containerRef;
}