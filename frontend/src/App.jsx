import React from 'react';
import { DndContext } from "@dnd-kit/core";

// Components
import Board from './components/Board';


function App() {
  return (
    <div className="flex flex-col h-screen bg-indigo-200 max-h-full">
      <h1 className="p-10 font-semibold text-2xl py-2">BSS Tickets</h1>
      <p className='px-10 '>Add new tickets, double click for details. Click and drag to move cards</p>
      <Board/>
    </div>
  );
};

export default App;