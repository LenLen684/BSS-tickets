import React from 'react';
import { useState, useEffect } from 'react';

const url = import.meta.env.VITE_API_URL


const dateFormatOptions = {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
};

function AllComments({ card }) {
    const [showCreateComment, setShowCreateComment] = useState(true)
    const [comments, setComments] = useState([])

    useEffect(() => {
        fetch(`${url}/cardAndComments/${card.id}`)
            .then(res => res.json())
            .then(data => {
                console.log(data['comments'])
                setComments(data['comments'])
            })
    }, [])

    useEffect(() => {
        if (showCreateComment) {

            fetch(`${url}/cardAndComments/${card.id}`)
                .then(res => res.json())
                .then(data => {
                    console.log(data['comments'])
                    setComments(data['comments'])
                })
        }
    }, [showCreateComment])

    return (
        <div>
            <h2>Comments</h2>
            {comments.map((comment, index) => {
                return (
                    <div className='p-1 border rounded-md border border-gray-300 shadow-sm'>
                        <h2 className='text-md'>{comment.user.username}</h2>
                        <p className='text-md'>{comment.text}</p>
                        <p className='text-sm'>{(comment.createdAt ? new Date(comment.createdAt).toLocaleString(undefined, dateFormatOptions) : '')}</p>
                    </div>
                )
            })}
            {showCreateComment && <button onClick={() => { setShowCreateComment(!showCreateComment) }}
                className='my-2 px-4 py-2 font-bold text-xl bg-blue-400 text-white hover:bg-blue-700 rounded cursor-pointer'>Add Comment</button>}
            {!showCreateComment && <CreateComments card={card} show={setShowCreateComment} />}
        </div>
    );
}

function CreateComments({ card, show }) {
    const [commentText, setCommentText] = useState('')

    const handleText = (event) => {
        const q = event.target.value
        setCommentText(q)
    }

    const submitComment = async (event) => {
        await fetch(`${url}/comment`, {
            method: 'POST', // Must be uppercase
            headers: {
                'Content-Type': 'application/json', // Alerts server to JSON payload
                'Accept': 'application/json'        // Alerts server you want JSON back
            },
            body: JSON.stringify({
                cardID: card.id,
                text: commentText
            }),
            credentials: 'include'
        })
        show(true)
    }

    return (
        <div className='p-1 border rounded-md border border-gray-300 shadow-sm'>
            <textarea
                type="text"
                placeholder="Add a comment"
                value={commentText}
                onChange={handleText}
                className='w-full border border-gray-500 rounded-sm my-2'
            />
            <div className='grid grid-flow-col'>
                <button onClick={() => { show(true) }} className='justify-self-start self-start my-2 px-4 py-2 font-bold text-xl bg-red-400 text-white hover:bg-red-600 rounded cursor-pointer'>Cancel</button>
                <button onClick={submitComment} className='justify-self-end self-end my-2 px-4 py-2 font-bold text-xl bg-lime-700 text-white hover:bg-lime-600 rounded cursor-pointer'>Submit Comment</button>
            </div>
        </div>
    )
}

export { AllComments };