import React from 'react';
import { DndContext } from "@dnd-kit/core";

// Components
import Card from './Card';
import List from './List';

const url = 'http://localhost:5000'

const dummyData = [
  { id: 'L1', title: "List 1", cards: [ 
    { id: 'C1', title: "Card 1" },
    { id: 'C2', title: "Card 2" },
    { id: 'C3', title: "Card 3" },
    { id: 'C4', title: "Card 4" },
    { id: 'C5', title: "Card 5" },
  ] },
  { id: 'L2', title: "List 2", cards: [ 
    { id: 'C6', title: "Card 6" },
    { id: 'C7', title: "Card 7" },
    { id: 'C8', title: "Card 8" },
  ] },
];

function Board(){
    const [data, setList] = React.useState(dummyData);
    
    React.useEffect(() => {
        fetch(`${url}/list`)
            .then(res => res.json())
            .then(data => {
                setList(data)
                console.log(data)
            })
    }, []);

    function handleDragEnd(event) {
        const { active, over } = event;
        if (over && over.id != data.find(item => item.cards.find(card => card.id == active.id))) {    
            let updatedItems = data;
            const oldListIndex = updatedItems.findIndex(item => item.cards.find(card => card.id === active.id))
            const oldCardIndex = updatedItems[oldListIndex].cards.findIndex(card => card.id === active.id)
            const movedItem = updatedItems[oldListIndex].cards[oldCardIndex];
            updatedItems[oldListIndex].cards.splice(oldCardIndex, 1)
            updatedItems.find(item => item.id == over.id).cards.splice(0, 0, movedItem);
            console.log(updatedItems)
            fetch(`${url}/changeList`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json', 
                    'Accept': 'application/json'        
                },
                body: JSON.stringify(
                    {
                        cardID: active.id,
                        newList: over.id,
                        oldList: updatedItems.find(item => item.cards.find(card => card.id === active.id)).id
                    }
                )
            })

            // On move must update list, update card
            // Front end already handles the  logic of the list, just need to update the backend with the cards and such
        
            setList(prev => ([...updatedItems]));       
        }
    }

    return (
    <DndContext onDragEnd={handleDragEnd}>
        <div className="flex items-start -mx-2 overflow-x-scroll h-full">
            {data.map((list, listPosition) => {
            return (
                <List id={list.id} key={list.id} name={list.title} setBoard={setList}>
                {data[listPosition].cards.map((card) => {
                    return (
                    <Card id={card.id} key={card.id} title={card.title} description={card.description} />
                    );
                })}
                </List>
            );
            })}
        </div>
    </DndContext>
    );
}

export default Board