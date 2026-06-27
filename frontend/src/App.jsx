import React from 'react';
import { DndContext } from "@dnd-kit/core";

// Components
import Card from './components/Card';
import List from './components/List';


const dummyData = [
  { id: 'L1', name: "List 1", cards: [ 
    { id: 'C1', title: "Card 1" },
    { id: 'C2', title: "Card 2" },
    { id: 'C3', title: "Card 3" },
    { id: 'C4', title: "Card 4" },
    { id: 'C5', title: "Card 5" },
  ] },
  { id: 'L2', name: "List 2", cards: [ 
    { id: 'C6', title: "Card 6" },
    { id: 'C7', title: "Card 7" },
    { id: 'C8', title: "Card 8" },
  ] },
];

function App() {
  const [data, setList] = React.useState(dummyData);
  
  function handleDragEnd(event) {
    const { active, over } = event;
    // console.log(active)
    // console.log(over)
    console.log(active.id, over.id)
    console.log(data.find(item => item.cards.find(card => card.id == active.id)))
    if (over && over.id != data.find(item => item.cards.find(card => card.id == active.id).id)) {
    
      const updatedItems = data;
      console.log(updatedItems)
      // console.log(data)
      // console.log(updatedItems.find(item => item.cards.find(card => card.id = active.id)).cards)
      const [movedItem] = updatedItems.find(item => item.cards.find(card => card.id = active.id)).cards.splice(active.id, 1);
      updatedItems.find(item => item.id == over.id).cards.splice(over.id, 0, movedItem);
      setList(updatedItems);
    }
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>  
      <div className="p-10 flex flex-col h-screen">
        <h1 className="font-semibold text-3xl py-2">Trello-Style Drag & Drop</h1>
        <p>Let's drag some cards around!</p>
        <div className="flex items-start -mx-2 overflow-x-scroll h-full">
          {data.map((list, listPosition) => {
            return (
              <List id={list.id} key={list.id} name={list.name}>
                {data[listPosition].cards.map((card) => {
                  return (
                    <Card id={card.id} key={card.id} title={card.title} />
                  );
                })}
              </List>
            );
          })}
        </div>
      </div>
    </DndContext>
  );
};

export default App;