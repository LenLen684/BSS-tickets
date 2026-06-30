import {useState} from 'react';
import { useDraggable } from '@dnd-kit/core';


function NewCard({targetListId}) {
    const [showElement, setShow] = useState(false)


    return (
        <div className="rounded bg-white border border-gray-300 shadow-sm grid grid-flow-row justify-items-stretch">
            <button className='bg-white border border-gray-300 rounded-sm' 
            onClick={() => setShow(!showElement)}>Add Card</button>
            
            {showElement && 
                <CardForm 
                    setShow={setShow}
                    targetListId={targetListId}/>
            }

        </div>
    );
};



function CardForm({setShow, targetListId}){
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
        console.log(formData)
    };
  
    const handleSubmit = (event) => {
        event.preventDefault();
        setShow(false)
    }

    return (
        // <form onSubmit={handleSubmit} className='grid grid-flow-row justify-items-stretch rounded-lg bg-white border border-gray-300 rounded-sm'>
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/30 p-4 backdrop-blur-sm ">
            <div className='relative w-full grid grid-flow-row items-center max-w-md rounded-2xl bg-white p-6 shadow-2xl'>
                <button onClick={() => { 
                        setFormData({
                            title: '',
                            orderType: 'Pending Order',
                            description: ''
                        })
                        setShow(false)
                    }
                } className='justify-self-end px-3 py-3 font-bold text-xl'>x</button>
                <form onSubmit={handleSubmit} className="relative w-full grid grid-flow-row items-center max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                    <label className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm">
                        Title:
                        <input type='text' name='title' value={formData.title} onChange={handleChange} placeholder='Enter Title Here' className="px-4"/>
                    </label>
                    <label className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm">
                        Type:
                        <select name='orderType' value={formData.orderType} onChange={handleChange} className="px-4 justify-items-stretch">
                            <option value='Pending Order'>Pending Order</option>
                            <option value='Price Change'>Price Change</option>
                            <option value='TOS Credit'>Add Back Credit TOS</option>
                            <option value='Allotments'>Allotments</option>
                            <option value='Other'>Other</option>
                        </select>
                    </label>
                    <label className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm">
                        Description:
                        <textarea name='description' value={formData.description} onChange={handleChange} placeholder='Enter Description here'
                            className=''/>
                    </label>
                    {/* <label className="px-6 py-1">
                        Images:
                        < value={state.value} onChange={handleChange} />
                    </label> */}
                    <input type="submit" value="Submit" className="px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm"/>
                </form>
            </div>
        </div>
    );
}

export default NewCard;