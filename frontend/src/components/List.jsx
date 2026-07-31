import React from 'react';
import { useDroppable } from '@dnd-kit/core';

import NewCard from './NewCard';

function List({ id, name, children, setBoard }) {
  const { setNodeRef } = useDroppable({
    id,
  });
  return (
    <div
      id={id}
      ref={setNodeRef}
    className="overflow-y-auto overflow-x-hidden h-[95%]"
    >
      <NewCard
        targetListId={id}
        setBoard={setBoard}
      />
      {children}
    </div>
  );
};

export default List;