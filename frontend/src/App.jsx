import React from 'react';

// Components
import Card from './components/Card';
import List from './components/List';


const dummyData = [
  { id: 1, name: "List 1", cards: [ 
    { id: 1, title: "Card 1" },
    { id: 2, title: "Card 2" },
    { id: 3, title: "Card 3" },
    { id: 4, title: "Card 4" },
    { id: 5, title: "Card 5" },
  ] },
  { id: 2, name: "List 2", cards: [ 
    { id: 6, title: "Card 6" },
    { id: 7, title: "Card 7" },
    { id: 8, title: "Card 8" },
  ] },
];

function App() {
  const [data, setData] = React.useState(dummyData);
  
  return (
    <div className="p-10 flex flex-col h-screen">
      <h1 className="font-semibold text-3xl py-2">Trello-Style Drag & Drop</h1>
      <p>Let's drag some cards around!</p>
      <div className="flex items-start -mx-2 overflow-x-scroll h-full">
        {data.map((list, listPosition) => {
          return (
            <List key={list.id} name={list.name}>
              {data[listPosition].cards.map((card) => {
                return (
                  <Card key={card.id} title={card.title} />
                );
              })}
            </List>
          );
        })}
      </div>
    </div>
  );
};

export default App;