import React, { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';


function Card({ id, data }) {
    const [showDetails, setShowDetails] = useState(false)
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id,
    });
    const style = {
        transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
    };
    let colorStyle = ""
    switch (data.orderType){
        case 'Pending Order':
            colorStyle = "bg-rose-100"
            break;
        case 'TOS Credit':
            colorStyle = "bg-orange-100"
            break;
        case 'Allotments':
            colorStyle = "bg-yellow-100"
            break;
        case 'Price Change':
            colorStyle = "bg-sky-100"
            break;
        case 'Other':
            colorStyle = "bg-teal-100"
            break;
    }
        

    return (
        <div 
        id={id}
        ref={setNodeRef} {...listeners} {...attributes} style={style}
        // onDoubleClick={() => {setShowDetails(!showDetails)}}
        className={`rounded-lg border border-gray-300 shadow-sm p-5 m-2 ${colorStyle}`}>
            <h3 className="font-bold text-md my-1">{ data.title }</h3>
            <p className='text-sm my-1'>{ data.orderType }</p>
            {showDetails && <CardDetails card={data} setShow={setShowDetails}/>}
        </div>
    );
};

function CardDetails({card, setShow}){
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/30 p-4 backdrop-blur-sm ">
            <div className='relative w-full flex flex-col min-w-md max-w-4xl min-h-9/10 rounded-2xl bg-white p-6 shadow-2xl'>
                <button onClick={() => { 
                        setShow(false)
                    }
                } className='justify-self-end self-end px-3 py-3 font-bold text-xl'>x</button>
            </div>
        </div>
    );
}


export default Card;