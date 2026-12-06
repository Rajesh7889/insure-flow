'use client';

import { ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export function OpenDrawerButton({
  children,
  activeView,
}: {
  children: ReactNode;
  activeView: string;
}) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);

      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);

      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed left-0 top-28 z-50 flex h-12 w-14 items-center justify-center rounded-r-xl border border-white/20 bg-(--secondary)/35 text-white shadow-xl backdrop-blur-md backdrop-saturate-150 transition-all duration-300 hover:w-12 hover:border-white/40 hover:bg-(--secondary) md:hidden"
        >
          <ChevronRight className="h-6 w-5" />
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-40"
          onClick={() => setIsOpen(false)}
          aria-hidden
        />
      )}

      <aside
        ref={drawerRef}
        className={`fixed left-0 top-0 z-50 h-full w-4/6 bg-(--secondary) shadow-lg transition-transform duration-300 ease-in-out sm:w-96 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="relative flex w-full justify-between">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute right-0 top-0 p-4"
          >
            <X className="h-6 w-5 text-(--theme)" />
          </button>
        </div>

        {children}
      </aside>
    </div>
  );
}
