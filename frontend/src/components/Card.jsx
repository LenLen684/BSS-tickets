import React from 'react';
import { useDraggable } from '@dnd-kit/core';


function Card({ id, title, description = "Drag and drop me!" }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id,
    });
    const style = {
        transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
    };
    return (
        <div 
        id={id}
        ref={setNodeRef} {...listeners} {...attributes} style={style}
        className="rounded-lg bg-white border border-gray-300 shadow-sm p-5 m-2">
            <h3 className="font-bold text-lg my-1">{ title }</h3>
            <p>{ description }</p>
        </div>
    );
};

export default Card;