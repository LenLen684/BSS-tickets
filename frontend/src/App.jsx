import React from 'react';
import { DndContext } from "@dnd-kit/core";

// Components
import Board from './components/Board';


function App() {
  return (
    <div>
      <div className="p-10 flex flex-col h-screen">
        <h1 className="font-semibold text-3xl py-2">BSS Tickets</h1>
        <p>Add to new tickets, double click for details</p>
      <Board>
      </Board>
      </div>
    </div>
  );
};

export default App;