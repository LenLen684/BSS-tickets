import React from 'react';
import { DndContext } from "@dnd-kit/core";

// Components
import Card from './Card';
import List from './List';

const url = 'http://10.230.15.30/ticketapi'
let socket = new WebSocket('ws://10.230.15.30:5001');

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
    const [key, setKey] = React.useState('')
    const [justLists, setAllLists] = React.useState(dummyData)

    React.useEffect(() => {
        console.log('Initializing')
        fetch(`${url}/list`)
        .then(res => res.json())
            .then(data => {
                setList(data)
                console.log(data)
                let temp = []
                data.forEach(element => {
                    temp.push({id: element.id, name:element.title})
                });
                setAllLists(temp)
            })
    }, []);
    
    socket.onopen = () => console.log('Connected to server');
    React.useEffect(() => {
        // Check websocket if key is the same
        if (socket.readyState === socket.OPEN){
            socket.send(key)
        }
    }, [key])
    socket.onmessage = (event) => {
        console.log(event.data)
        if(event.data != 'true'){
            setKey(event.data);
            fetch(`${url}/list`)
            .then(res => res.json())
            .then(data => {
                setList(data)
            })
        }
    };
    socket.onclose = () => {
        console.log('Socket closed. Reconnecting in 3 seconds...');
        setTimeout(() => {
        socket = new WebSocket('ws://10.230.15.30:5001'); // Try reconnecting
        }, 3000);
    };
    socket.onerror = (msg) => {
        console.log(msg)
        socket.close()
    }

    function handleDragEnd(event) {
        const { active, over } = event;
        if (over && over.id != data.find(item => item.cards.find(card => card.id == active.id)).id) {    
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
            const quickKey = Math.random().toString(36).substring(2, 11);
            setKey(quickKey)
        }
    }

    return (
    <DndContext onDragEnd={handleDragEnd}>
        <div className="flex items-start -mx-2 overflow-x-scroll h-full">
            {data.map((list, listPosition) => {
            return (
                <List className='flex items-start -mx-2 overflow-x-scroll h-full' id={list.id} key={list.id} name={list.title} setBoard={setKey}>
                {data[listPosition].cards.map((card) => {
                    return (
                    <Card id={card.id} key={card.id} data={card} setKey={setKey} listID={list.id} listName={list.title} justLists={justLists}/>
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