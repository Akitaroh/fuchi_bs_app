import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
  className?: string;
  icon?: string;
}

export function Card({ title, children, className = '', icon }: CardProps) {
  return (
    <div className={`bg-white rounded-2xl shadow-md border border-gray-100 p-6 ${className}`}>
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        {icon && <span>{icon}</span>}
        {title}
      </h3>
      {children}
    </div>
  );
}
