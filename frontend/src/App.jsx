import React from 'react';
import { DndContext } from "@dnd-kit/core";

// Components
import Board from './components/Board';

function App() {
  return (
    <div className="h-screen bg-indigo-200 max-h-full">
      <Board/>
    </div>
  );
};

export default App;