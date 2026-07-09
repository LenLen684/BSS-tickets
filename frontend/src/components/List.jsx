import React from 'react';
import { useDroppable } from '@dnd-kit/core';

import NewCard from './NewCard';

function List({ id, name, children, setBoard }) {
  const { setNodeRef } = useDroppable({
    id,
  });
  const style = {
    padding: 10, border: "2px dashed #ccc"
  };


  return (
    <div
      id={id}
      ref={setNodeRef} style={style}
    className="rounded-lg bg-gray-100 p-1 mx-1 my-3 w-70 shrink-0 grow-0 shadow overflow-y-scroll h-full overflow-x-hidden"
    >
      <NewCard
        targetListId={id}
        setBoard={setBoard}
      />
      <div className="px-1 py-1">
        <h2 className="font-bold text-xl my-1">{name}</h2>
      </div>
      {children}
    </div>
  );
};

export default List;