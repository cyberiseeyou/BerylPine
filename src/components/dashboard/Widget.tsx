import React, { ReactNode } from 'react';

interface WidgetProps {
  title: string;
  children: ReactNode;
}

export default function Widget({ title, children }: WidgetProps) {
  return (
    <div data-testid="dashboard-widget" className="bg-gray-800 rounded p-4 text-gray-100">
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      {children}
    </div>
  );
}
