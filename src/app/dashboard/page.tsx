'use client';
import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import SystemHealth from '@/components/dashboard/widgets/SystemHealth';
import ClientSummary from '@/components/dashboard/widgets/ClientSummary';
import ActiveAttacks from '@/components/dashboard/widgets/ActiveAttacks';
import LogTail from '@/components/dashboard/widgets/LogTail';

const initialWidgets = [
  { id: 'system', component: <SystemHealth /> },
  { id: 'clients', component: <ClientSummary /> },
  { id: 'attacks', component: <ActiveAttacks /> },
  { id: 'logs', component: <LogTail /> },
];

export default function DashboardPage() {
  const [widgets, setWidgets] = useState(initialWidgets);

  const onDragEnd = (result: any) => {
    if (!result.destination) return;
    const reordered = Array.from(widgets);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);
    setWidgets(reordered);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="dashboard" direction="horizontal">
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {widgets.map((w, idx) => (
              <Draggable key={w.id} draggableId={w.id} index={idx}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    {w.component}
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
