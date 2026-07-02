import {useState} from 'react';
import { useDraggable } from '@dnd-kit/core';

const url = 'http://10.230.15.30/ticketapi'

function NewCard({targetListId, setBoard}) {
    const [showElement, setShow] = useState(false)


    return (
        <div className="rounded bg-white border border-gray-300 shadow-sm grid grid-flow-row justify-items-stretch">
            <button className='bg-white border border-gray-300 rounded-sm' 
            onClick={() => setShow(!showElement)}>Add Card</button>
            
            {showElement && 
                <CardForm 
                    setShow={setShow}
                    targetListId={targetListId}
                    setBoard={setBoard}
                    />
            }

        </div>
    );
};



function CardForm({setShow, targetListId, setBoard}){
    const [unfilled, setShowError] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        orderType: 'Pending Order',
        description: ''
    })

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value 
        }));
    };
  
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (formData.title && formData.orderType && formData.description){
            setShow(false)
            setShowError(false)
            let payload = {
                id: '',
                title: formData.title,
                orderType: formData.orderType,
                description: formData.description,
                images: []
            }
            await fetch(`${url}/lastCardID`)
                .then(res => res.json())
                .then(data => {
                    console.log(data)
                    console.log(data.id.split("C"))
                    const id = Number(data.id.split("C")[1]) + 1
                    payload.id = `C${id}`
                })
            console.log(payload)
            await fetch(`${url}/card`, {
                    method: 'POST', // Must be uppercase
                    headers: {
                        'Content-Type': 'application/json', // Alerts server to JSON payload
                        'Accept': 'application/json'        // Alerts server you want JSON back
                    },
                    body: JSON.stringify(payload) // Converts JS object to JSON string
                })
            await fetch(`${url}/changeList`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json', 
                    'Accept': 'application/json'        
                },
                body: JSON.stringify(
                    {
                        cardID: payload.id,
                        newList: targetListId
                    }
                )
            })
            const quickKey = Math.random().toString(36).substring(2, 11);
            setBoard(quickKey)
        } else {
            setShowError(true)
        }
    }

    return (
        // <form onSubmit={handleSubmit} className='grid grid-flow-row justify-items-stretch rounded-lg bg-white border border-gray-300 rounded-sm'>
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/30 p-4 backdrop-blur-sm ">
            <div className='relative w-full flex flex-col min-w-md max-w-4xl min-h-9/10 rounded-2xl bg-white p-6 shadow-2xl'>
                <button onClick={() => { 
                        setFormData({
                            title: '',
                            orderType: 'Pending Order',
                            description: ''
                        })
                        setShow(false)
                    }
                } className='justify-self-end self-end px-3 py-3 font-bold text-xl'>x</button>
                <form onSubmit={handleSubmit} className="w-full grid grid-flow-row grid-rows-6 items-center min-w-md rounded-2xl min-h-8/10 bg-white p-6 shadow-2xl">
                    <label className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm">
                        Title:
                        <input type='text' name='title' value={formData.title} onChange={handleChange} placeholder='Enter Title Here' className="px-4"/>
                    </label>
                    <label className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm max-h-full">
                        Type:
                        <select name='orderType' value={formData.orderType} onChange={handleChange} className="px-4 justify-items-stretch">
                            <option value='Pending Order'>Pending Order</option>
                            <option value='Price Change'>Price Change</option>
                            <option value='TOS Credit'>Add Back Credit TOS</option>
                            <option value='Allotments'>Allotments</option>
                            <option value='Other'>Other</option>
                        </select>
                    </label>
                    <label className="px-3 py-1 border border-gray-300 rounded-sm col-span-2 row-span-4 min-h-9/10 max-h-full justify-items">
                        Description:
                        
                        <textarea name='description' value={formData.description} onChange={handleChange} placeholder='Enter Description here'
                            className='h-full min-w-3xl w-full field-sizing-content max-h-55'/>
                    </label>
                    {/* <label className="px-6 py-1">
                        Images:
                        < value={state.value} onChange={handleChange} />
                    </label> */}
                    <input type="submit" value="Submit" className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm col-span-2"/>
                    {unfilled && <label className='text-red-700 col-span-2'>All fields must be filled</label>}
                </form>
            </div>
        </div>
    );
}

export default NewCard;