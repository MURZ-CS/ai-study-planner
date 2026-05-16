import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { GripVerticalIcon } from '@heroicons/react/24/outline';

const DragDropSubjects = ({ subjects, onSubjectsReorder }) => {
  const [items, setItems] = useState(subjects);

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    
    const reordered = Array.from(items);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);
    
    setItems(reordered);
    
    // Update priorities based on new order
    const updatedPriorities = reordered.map((item, idx) => ({
      ...item,
      priority: idx === 0 ? 'high' : idx === 1 ? 'medium' : 'low'
    }));
    
    onSubjectsReorder(updatedPriorities);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="subjects">
        {(provided) => (
          <div {...provided.droppableProps} ref={provided.innerRef}>
            {items.map((subject, index) => (
              <Draggable key={subject.id || index} draggableId={`subject-${index}`} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    className={`bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mb-2 flex items-center ${
                      snapshot.isDragging ? 'shadow-lg ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <div {...provided.dragHandleProps} className="cursor-move mr-3">
                      <GripVerticalIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">{subject.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Exam: {subject.exam_date} | Priority: {subject.priority}
                      </p>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      #{index + 1}
                    </div>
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
};

export default DragDropSubjects;