import React from 'react';
import { useDroppable } from '@dnd-kit/core';

import NewCard from './NewCard';

function List({ id, name, children }) {
    const {setNodeRef } = useDroppable({
        id,
    });
    const style = {
        padding: 20, border: "2px dashed #ccc" 
    };
  return (
    <div 
    id={id}
    ref={setNodeRef}  style={style}
    className="rounded-xl bg-gray-100 p-2 mx-2 my-5 w-80 shrink-0 grow-0 shadow">
      <NewCard 
        targetListId={id}
      />
      <div className="px-6 py-1">
        <h2 className="font-bold text-xl my-1">{ name }</h2>
      </div>
      { children }
    </div>
  );
};

export default List;