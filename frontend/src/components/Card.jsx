import React, { useState, useEffect } from 'react';
import { useDraggable } from '@dnd-kit/core';

const url = 'http://10.230.15.30/ticketapi'

function Card({ id, data, setKey, listName, listID, justLists }) {
    const [showDetails, setShowDetails] = useState(false)
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id,
    });

    let colorStyle = ""
    switch (data.orderType) {
        case 'Pending Order':
            colorStyle = "bg-red-300"
            break;
        case 'TOS Credit':
            colorStyle = "bg-orange-200"
            break;
        case 'Allotments':
            colorStyle = "bg-yellow-100"
            break;
        case 'Price Change':
            colorStyle = "bg-sky-200"
            break;
        case 'Number Release':
            colorStyle = "bg-pink-200"
            break;
        case 'Other':
            colorStyle = "bg-stone-300"
            break;
    }


    return (
        <div>
            <div
                id={id}
                ref={setNodeRef} {...listeners} {...attributes}
                onDoubleClick={() => { setShowDetails(!showDetails) }}>
                <BaseCard data={data} id={id} />
            </div>
            {showDetails && <CardDetails card={data} setShow={setShowDetails} setKey={setKey} listName={listName} listID={listID} justLists={justLists} />}
        </div>
    );
}; ``

function BaseCard({ data, isOverlay }) {
    let colorStyle = ""
    switch (data.orderType) {
        case 'Pending Order':
            colorStyle = "bg-red-300"
            break;
        case 'TOS Credit':
            colorStyle = "bg-orange-200"
            break;
        case 'Allotments':
            colorStyle = "bg-yellow-100"
            break;
        case 'Price Change':
            colorStyle = "bg-sky-200"
            break;
        case 'Number Release':
            colorStyle = "bg-pink-200"
            break;
        case 'Other':
            colorStyle = "bg-stone-300"
            break;
    }


    return (
        <div className={`rounded-lg border border-gray-300 shadow-sm p-3 m-2 z-10 w-[232px] ${colorStyle}`}
            style={{
                opacity: isOverlay ? 0.9 : 1,
                cursor: 'grab'
            }}>
            <h3 className="font-bold text-md my-1">{data.title}</h3>
            <p className='text-sm my-1'>{data.orderType}</p>
        </div>
    )
}

function CardDetails({ card, setShow, setKey, listName, listID, justLists }) {
    const [edit, setEdit] = useState(false)
    const [imageData, setImageData] = useState([])

    useEffect(() => {
        let temparr = []
        card.images.forEach(img => {
            const tempurl = url + '/getPicture/' + img.fileName
            temparr.push(tempurl)
        });
        setImageData(temparr)
    }, [])



    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/30 p-4 backdrop-blur-sm ">
            <div className='relative w-full flex flex-col min-w-md max-w-4xl min-h-9/10 rounded-2xl bg-white p-6 shadow-2xl'>
                {!edit && <CardView card={card} setShow={setShow} setEdit={setEdit} imageData={imageData} />}
                {edit && <CardEditForm card={card} setShow={setEdit} setKey={setKey} showDetails={setShow} listName={listName} listID={listID} justLists={justLists} imageData={imageData} />}
            </div>
        </div>
    );
}

function CardView({ card, setShow, setEdit, imageData }) {
    return (
        <div>
            <div className='w-full grid grid-flow-col'>
                <button onClick={() => {
                    setEdit(true)
                }
                } className='justify-self-start self-start text-lg bg-blue-400 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Edit</button>
                <button onClick={() => {
                    setShow(false)
                }
                } className='justify-self-end self-end px-4 py-2 font-bold text-xl bg-blue-400 text-white hover:bg-blue-700 rounded'>x</button>

            </div>
            <h2 className="font-bold text-2xl my-1">{card.title}</h2>
            <div className='px-4 grid grid-cols-2 '>
                <p className='text-sm my-1'>{'ID: ' + card.id}</p>
                <p className='text-sm my-1'>{'Card Type: ' + card.orderType}</p>
                <div className='col-span-2 max-h-[30vh]'>
                    <p className='text-lg my-1'>{'Description'}</p>
                    <p className='inline-block h-full text-sm my-1 col-span-2 overflow-y-auto'>{card.description}</p>
                </div>
                <div className='py-8 col-span-2'>
                    <p className='text-lg my-1'>{'Images'}</p>
                    <div
                        style={{
                            border: '2px dashed #ccc',
                            textAlign: 'center'
                        }}
                        className='flex overflow-x-scroll w-full relative max-h-[40vh]'
                    >
                        {imageData.map((image, position) => {
                            return (
                                <img
                                    src={image}
                                    key={'img' + position}
                                    className='w-full h-auto m-1 object-contain'
                                ></img>
                            );
                        })}
                    </div>

                </div>
            </div>
        </div>
    )
}

function CardEditForm({ showDetails, setShow, card, setKey, listName, listID, justLists, imageData }) {
    const [deleteConfirmation, showDelete] = useState(false)
    const [parentList, setParent] = useState({
        cardID: card.id,
        oldList: listID,
        oldListName: listName,
        newList: listID
    })
    const [unfilled, setShowError] = useState(false)
    const [formData, setFormData] = useState({
        id: card.id,
        title: card.title,
        orderType: card.orderType,
        description: card.description
    })

    const moveCard = async (event) => {
        const { name, value } = event.target;
        const tempList = justLists.find(list => list.id = value)
        console.log(justLists.find(list => list.id = value))
        console.log(tempList, value)

        await fetch(`${url}/changeList`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                cardID: card.id,
                oldList: parentList.newList,
                oldListName: tempList.name,
                newList: tempList.id
            })
        })
        console.log(tempList.name)
        setParent({
            cardID: card.id,
            oldList: parentList.newList,
            oldListName: tempList.name,
            newList: tempList.id
        })
        const quickKey = Math.random().toString(36).substring(2, 11);
        setKey(quickKey)
    }

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (formData.title && formData.orderType && formData.description) {
            setShow(false)
            setShowError(false)
            await fetch(`${url}/card`, {
                method: 'PATCH', // Must be uppercase
                headers: {
                    'Content-Type': 'application/json', // Alerts server to JSON payload
                    'Accept': 'application/json'        // Alerts server you want JSON back
                },
                body: JSON.stringify(formData) // Converts JS object to JSON string
            })
            const quickKey = Math.random().toString(36).substring(2, 11);
            setKey(quickKey)
        } else {
            setShowError(true)
        }
    }

    const handleDelete = async (event) => {
        await fetch(`${url}/removeCard`, {
            method: 'POST', // Must be uppercase
            headers: {
                'Content-Type': 'application/json', // Alerts server to JSON payload
                'Accept': 'application/json'        // Alerts server you want JSON back
            },
            body: JSON.stringify({ cardID: formData.id }) // Converts JS object to JSON string
        })
        const quickKey = Math.random().toString(36).substring(2, 11);
        setKey(quickKey)
        setShow(false)
        showDetails(false)
    }

    return (
        // <form onSubmit={handleSubmit} className='grid grid-flow-row justify-items-stretch rounded-lg bg-white border border-gray-300 rounded-sm'>
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/30 p-4 backdrop-blur-sm ">
            <div className='relative w-full flex flex-col min-w-md max-w-4xl min-h-9/10 rounded-2xl bg-white p-6 shadow-2xl'>
                <button onClick={() => {
                    setShow(false)
                }
                } className='justify-self-end self-end px-3 py-3 font-bold text-xl'>x</button>
                <form onSubmit={handleSubmit} className="w-full grid grid-flow-row grid-rows-7 items-center min-w-md rounded-2xl min-h-8/10 bg-white p-6 shadow-2xl">
                    <label className=''>Card ID: {card.id}</label>
                    <label className=''>List: {listName}
                        {/* <select name='List' value={listName} onChange={moveCard} className="px-4 justify-items-stretch">
                            {justLists.map((element) => {
                                return (<option value={element.id} key={element.name}>{element.name}</option>);
                            })}
                        </select> */}
                    </label>
                    <label className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm">
                        Title:
                        <input type='text' name='title' value={formData.title} onChange={handleChange} placeholder='Enter Title Here' className="px-4" />
                    </label>
                    <label className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm max-h-full">
                        Type:
                        <select name='orderType' value={formData.orderType} onChange={handleChange} className="px-4 justify-items-stretch">
                            <option value='Pending Order'>Pending Order</option>
                            <option value='Price Change'>Price Change</option>
                            <option value='TOS Credit'>Add Back Credit TOS</option>
                            <option value='Allotments'>Allotments</option>
                            <option value='Number Release'>Number Release</option>
                            <option value='Other'>Other</option>
                        </select>
                    </label>
                    <label className="px-3 py-1 border border-gray-300 rounded-sm col-span-2 row-span-4 min-h-9/10 max-h-full justify-items">
                        Description:

                        <textarea name='description' value={formData.description} onChange={handleChange} placeholder='Enter Description here'
                            className='h-full min-w-3xl w-full field-sizing-content max-h-55' />
                    </label>
                    {/* <label className="px-6 py-1">
                        Images:
                        < value={state.value} onChange={handleChange} />
                    </label> */}
                    <input type="submit" value="Submit" className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm col-span-2" />
                    {unfilled && <label className='text-red-700 col-span-2'>All fields must be filled</label>}
                </form>
                <button onClick={() => {
                    showDelete(true)
                }
                } className='justify-self-end self-end text-lg bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded m-4'> DELETE </button>
                {deleteConfirmation &&
                    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 backdrop-blur-sm ">
                        <div className='relative grid grid-flow-col grid-cols-2 grid-rows-2 min-w-md max-w-4xl p-6 rounded-2xl bg-gray-200 p-6'>
                            <h2 className='place-self-center text-center col-span-2 justtify-self-center self-center font-bold'> ARE YOU SURE </h2>
                            <button onClick={() => {
                                showDelete(false)
                            }
                            } className='justify-self-start self-start text-lg bg-blue-400 hover:bg-blue-700 text-white font-bold py-2 px-5 rounded m-4'> Cancel </button>
                            <button onClick={handleDelete} className='justify-self-end self-end text-lg bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-5 rounded m-4'> DELETE </button>
                        </div>
                    </div>
                }
            </div>
        </div>
    );
}


export { Card, BaseCard };