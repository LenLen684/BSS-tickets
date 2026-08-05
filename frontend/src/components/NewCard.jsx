import { useState, useEffect } from 'react';
import { useDraggable } from '@dnd-kit/core';

const url = import.meta.env.VITE_API_URL

function NewCard({ targetListId, setBoard }) {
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



function CardForm({ setShow, targetListId, setBoard }) {
    const [unfilled, setShowError] = useState(false)
    const [imageData, setImageData] = useState([])
    const [selectedImage, setSelectedImage] = useState()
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
        if (formData.title && formData.orderType && (formData.description || imageData)) {
            setShow(false)
            setShowError(false)
            let payload = {
                id: '',
                title: formData.title,
                orderType: formData.orderType,
                description: formData.description,
                images: []
            }
            const formdata = new FormData();
            if (imageData.length > 0) {

                imageData.forEach(element => {
                    formdata.append('gallery', element.file)
                });
                // payload.append('gallery', imageData[0].file)
                await fetch(`${url}/pictures`, {
                    method: 'POST', // Must be uppercase
                    body: formdata // Converts JS object to JSON string
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data)
                        payload.images = data.map(img => img._id)
                    })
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
                body: JSON.stringify(payload),
                credentials: 'include'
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
                ),
                credentials: 'include'
            })
            const quickKey = Math.random().toString(36).substring(2, 11);
            setBoard(quickKey)
        } else {
            setShowError(true)
        }
    }

    const handleDeleteImage = (event) => {
        if (selectedImage && (event.key === 'Backspace' || event.key === 'Delete')) {
            setImageData(prevItems => prevItems.filter(item => item.url !== selectedImage))
            setSelectedImage(null)
        }
    }

    const pasteImage = async (event) => {
        const items = event.clipboardData?.items;
        if (!items) return;

        for (let i = 0; i < items.length; i++) {
            // 2. Look specifically for image files
            if (items[i].type.indexOf("image") !== -1) {
                const file = items[i].getAsFile();
                const url = URL.createObjectURL(file);
                event.preventDefault();
                setImageData((prevChildren) => [...prevChildren, { url: url, file: file }]);
                break;
            }
        }
    }

    return (
        // <form onSubmit={handleSubmit} className='grid grid-flow-row justify-items-stretch rounded-lg bg-white border border-gray-300 rounded-sm'>
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/30 p-4 backdrop-blur-sm ">
            <div className='relative w-full flex flex-col min-w-md max-w-4xl min-h-9/10 rounded-2xl bg-white p-6 shadow-2xl '>
                <button onClick={() => {
                    setFormData({
                        title: '',
                        orderType: 'Pending Order',
                        description: ''
                    })
                    setShow(false)
                }
                } className='justify-self-end self-end px-4 py-2 font-bold text-xl bg-blue-400 text-white hover:bg-blue-700 rounded cursor-pointer'>x</button>
                <form onSubmit={handleSubmit} className="w-full grid grid-flow-row grid-rows-8 items-center min-w-md rounded-2xl min-h-8/10 bg-white p-6 shadow-2xl">
                    <label className="px-3 py-1 justify-items-stretch">
                        Ticket Title:
                        <input type='text' name='title' value={formData.title} onChange={handleChange} placeholder='Phone number or item name' className="p-3 w-full border border-gray-300 rounded-sm" />
                    </label>
                    <label className="px-3 py-1 justify-items-stretch max-h-full">
                        Type:
                        <select name='orderType' value={formData.orderType} onChange={handleChange} className="cursor-pointer p-4 justify-items-stretch w-full border border-gray-300 rounded-sm">
                            <option value='Pending Order'>Pending Order</option>
                            <option value='Price Change'>Price Change</option>
                            <option value='TOS Credit'>Add Back Credit TOS</option>
                            <option value='Allotments'>Allotments</option>
                            <option value='Number Release'>Number Release</option>
                            <option value='Unable to Suspend/Resume'>Unable to Suspend/Resume</option>
                            <option value='Missing Echarge'>Missing Echarge</option>
                            <option value='Other'>Other</option>
                        </select>
                    </label>
                    <label className="px-3 py-1 col-span-2 row-span-3 min-h-4/10 max-h-full justify-items">
                        Description:
                        <textarea name='description' value={formData.description} onChange={handleChange} placeholder='Please summarize the issue here'
                            className='min-w-3xl w-full min-height-40 max-h-55 border border-gray-300 rounded-sm' />
                    </label>
                    <div className='col-span-2 row-span-3 h-full'>
                        Images:
                        <div

                            onPaste={pasteImage}
                            style={{
                                border: '2px dashed #ccc',
                                textAlign: 'center'
                            }}
                            className='cursor-copy flex overflow-x-auto w-full overflow-y-hidden relative max-h-full min-h-0'
                        >
                            {imageData.length === 0 && <h3 className='font-bold p-20' >Click here or select this area, then press Ctrl+V (or Cmd+V) to paste an image</h3>}
                            {/* Pass the image URL to the child component */}
                            {imageData.map((image, position) => {
                                return (
                                    <img
                                        src={image.url}
                                        key={'img' + position}
                                        className={'w-full h-auto m-1 object-contain ' + (selectedImage === image.url && 'brightness-50')}
                                        onClick={() => setSelectedImage(image.url)}
                                        tabIndex={0}
                                        onKeyDown={handleDeleteImage}
                                    ></img>
                                );
                            })}
                        </div>

                    </div>
                    <input type="submit" value="Submit" className="cursor-pointer min-h-0 py-2 justify-items-stretch border border-gray-300 rounded-sm col-span-2 bg-blue-400 text-white hover:bg-blue-700" />
                    {unfilled && <label className='text-red-700 col-span-2'>All fields must be filled</label>}
                </form>
            </div>
        </div>
    );
}

export default NewCard;