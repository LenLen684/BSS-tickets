import { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';

const url = 'http://10.230.15.30/ticketapi'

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
        if (formData.title && formData.orderType && formData.description) {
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

    const handleDeleteImage = (event) => {
        console.log(event.key)
        if (selectedImage && (event.key === 'Backspace' || event.key === 'Delete')) {
            setImageData(prevItems => prevItems.filter(item => item.url !== selectedImage))
            setSelectedImage(null)
        }
        else if (event.key === 'ArrowUp'){
            
            // imageData.forEach(element => {
            //     console.log(element)
            // });
            
            const files = imageData.map(img => img.file)
            console.log(files)
            Math.random().toString(36).substring(2, 12);
            // If I want to send all the images on submit
                // Send the image
                // Receive the ID
                // add to form data
                // send new card object
            const payload = new FormData();
            // files.forEach(file => {
            //     payload.append('file', file)
            // });
            payload.append('gallery', files)
            fetch(`${url}/pictures`, {
                method: 'POST', // Must be uppercase
                body: payload // Converts JS object to JSON string
            })
            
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
                setImageData((prevChildren) => [...prevChildren, {url:url, file:file}]);
                break;
            }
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
                <form onSubmit={handleSubmit} className="w-full grid grid-flow-row grid-rows-8 items-center min-w-md rounded-2xl min-h-8/10 bg-white p-6 shadow-2xl">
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
                            <option value='Other'>Other</option>
                        </select>
                    </label>
                    <label className="px-3 py-1 border border-gray-300 rounded-sm col-span-2 row-span-3 min-h-4/10 max-h-full justify-items">
                        Description:

                        <textarea name='description' value={formData.description} onChange={handleChange} placeholder='Enter Description here'
                            className='min-w-3xl w-full field-sizing-content max-h-55' />
                    </label>
                    <div className='col-span-2 row-span-3 h-full min-h-0'>
                        Images:
                        <div
                        
                            onPaste={pasteImage}
                            style={{
                                border: '2px dashed #ccc',
                                textAlign: 'center'
                            }}
                            className='flex overflow-x-scroll w-full overflow-y-scroll relative max-h-full min-h-0'
                        >
                            {imageData.length === 0 && <h3>Click here or select this area, then press Ctrl+V (or Cmd+V) to paste an image</h3>}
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
                    <input type="submit" value="Submit" className="min-h-0 px-3 py-1 justify-items-stretch border border-gray-300 rounded-sm col-span-2" />
                    {unfilled && <label className='text-red-700 col-span-2'>All fields must be filled</label>}
                </form>
            </div>
        </div>
    );
}

export default NewCard;