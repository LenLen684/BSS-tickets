import React, { useState, useEffect } from 'react';
import { DndContext, DragOverlay, useSensors, useSensor, PointerSensor } from "@dnd-kit/core";
import { restrictToWindowEdges } from "@dnd-kit/modifiers";
import { restrictToParentElement } from '@dnd-kit/modifiers';

// Components
import { Card, BaseCard } from './Card';
import List from './List';

const url = import.meta.env.VITE_API_URL
let socket = new WebSocket('ws://10.230.15.30:5001');

const dummyData = [
    {
        id: 'L1', title: "List 1", cards: [
            { id: 'C1', title: "Card 1" },
            { id: 'C2', title: "Card 2" },
            { id: 'C3', title: "Card 3" },
            { id: 'C4', title: "Card 4" },
            { id: 'C5', title: "Card 5" },
        ]
    },
    {
        id: 'L2', title: "List 2", cards: [
            { id: 'C6', title: "Card 6" },
            { id: 'C7', title: "Card 7" },
            { id: 'C8', title: "Card 8" },
        ]
    },
];

function Board({logout}) {
    const [data, setList] = useState(dummyData);
    const [key, setKey] = useState('')
    const [tempData, setTempList] = useState(data)
    const [justLists, setAllLists] = useState(dummyData)
    const [activeId, setActiveId] = useState(null)
    const [activeCard, setActiveCard] = useState()
    const [query, setQuery] = useState('');


    React.useEffect(() => {
        console.log('Initializing')
        fetch(`${url}/list`)
            .then(res => res.json())
            .then(data => {
                setList(data)
                setTempList(data)
                console.log(data)
                let temp = []
                data.forEach(element => {
                    temp.push({ id: element.id, name: element.title })
                });
                setAllLists(temp)
            })
    }, []);

    socket.onopen = () => console.log('Connected to server');
    React.useEffect(() => {
        // Check websocket if key is the same
        if (socket.readyState === socket.OPEN) {
            socket.send(key)
        }
    }, [key])
    socket.onmessage = (event) => {
        console.log(event.data)
        if (event.data != 'true') {
            setKey(event.data);
            fetch(`${url}/list`)
                .then(res => res.json())
                .then(data => {
                    setList(data)
                    setTempList(data)
                })
            // Check for search query, update list to 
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

    async function handleQuery(event) {
        const q = event.target.value
        if (q.trim().length === 0) {
            setQuery('')
            setList(tempData)
        } else {
            setQuery(q)
            const ticketRegex = /^[C]\d+/i
            const cardTypes = ['Price Change', 'Pending Order', 'TOS Credit', 'Allotments', 'Number Release', 'Other', 'Unable to Suspend/Resume', 'Missing Echarge', 'Other']
            //Once query is set, look for the keywords in this order
            const lists = structuredClone(tempData)
            if (ticketRegex.test(q)) {
                // card.id
                lists.forEach(list => {
                    list.cards = list.cards.filter(card => card.id === q)
                });
                setList(lists)
            } else if (cardTypes.some(ct => ct.toLowerCase() == q.toLowerCase())) {
                // card.orderType
                // Also implement a filter select for the types of orders, maybe on the left side
                lists.forEach(list => {
                    list.cards = list.cards.filter(card => card.orderType.toLowerCase() == q.toLowerCase())
                });
                setList(lists)
            } else {
                let found = false
                lists.forEach(list => {
                    list.cards = list.cards.filter(card => (
                        (card.title && card.title.toLowerCase().includes(q.toLowerCase())) ||
                        (card.description && card.description.toLowerCase().includes(q.toLowerCase()))
                        // card.title.toLowerCase().includes(q.toLowerCase())
                    ))
                    if (list.cards.length > 0) {
                        found = true
                    }

                });
                if (found) {
                    setList(lists)
                }
                //  else {
                //     setList(tempData)
                // }
            }
        }
        // card.title or card.description

    }

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                delay: 150, // 250ms hold before dragging starts
                // tolerance: 10, // Pixels the user can move before dragging cancels
            },
        })
    )

    function handleDragStart(event) {
        console.log(event.active.id)
        setActiveId(event.active.id);
        data.forEach(item => {
            const cardData = item.cards.find(card => card.id == event.active.id)
            if (cardData) {
                console.log(cardData)
                setActiveCard(cardData)
                return;
            }
        })
    }

    function handleDragEnd(event) {
        setActiveId(null);
        setActiveCard(null)
        const { active, over } = event;
        if (over && over.id != data.find(item => item.cards.find(card => card.id == active.id)).id) {
            let updatedItems = data;
            const oldListIndex = updatedItems.findIndex(item => item.cards.find(card => card.id === active.id))
            const oldCardIndex = updatedItems[oldListIndex].cards.findIndex(card => card.id === active.id)
            const movedItem = updatedItems[oldListIndex].cards[oldCardIndex];
            updatedItems[oldListIndex].cards.splice(oldCardIndex, 1)
            updatedItems.find(item => item.id == over.id).cards.splice(0, 0, movedItem);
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
        <div className='h-screen overflow-y-hidden overflow-x-auto'>
            <div className='grid grid-cols-2'>
                <h1 className="font-bold text-3xl py-2 px-5">BSS Tickets</h1>
                <button className='justify-self-end self-end px-4 py-2 font-bold text-xl bg-rose-400 text-white hover:bg-rose-700 rounded cursor-pointer mx-3'
                    onClick={logout}>Log out</button>
            </div>
            <p className='px-10'>Add new tickets, double click for details. Click and drag to move cards</p>
            <input
                type="text"
                placeholder="Search with a keyword or ticket ID"
                value={query}
                onChange={handleQuery}
                className='px-4 py-2 w-[98vw] border border-gray-500 rounded-sm mx-6'
            />
            <DndContext
                onDragEnd={handleDragEnd}
                modifiers={[restrictToWindowEdges]}
                onDragStart={handleDragStart}
                sensors={sensors}
            >
                <div className="px-7 flex items-start h-full">
                    {data.map((list, listPosition) => {
                        return (
                            <div className='rounded-lg bg-gray-100 h-[85%] p-1 mx-1 my-3 w-70 shrink-0 grow-0 shadow'
                                style={{ padding: 10, border: "2px dashed #ccc" }}>

                                <div className="px-1 py-1">
                                    <h2 className="font-bold text-xl my-1">{list.title}</h2>
                                </div>
                                <List id={list.id} key={list.id} name={list.title} setBoard={setKey}>
                                    {data[listPosition].cards.map((card) => {
                                        return (
                                            <Card id={card.id} key={card.id} data={card} setKey={setKey} listID={list.id} listName={list.title} justLists={justLists} />
                                        );
                                    })}
                                </List>
                            </div>
                        );
                    })}
                </div>
                <DragOverlay>
                    {activeId ? <BaseCard id={activeId} isOverlay={true} data={activeCard} /> : null}
                </DragOverlay>
            </DndContext>
        </div>
    );
}

export default Board