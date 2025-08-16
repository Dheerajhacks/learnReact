import { useState } from "react"

export default function MyComponent(){
    const [name, setName] = useState("Guest")
    const [comment, setComment] = useState("")
    const [payment, setPayment] = useState("None")
    function handleNameChange (e){
        // console.log(e)
        setName(e.target.value)
    }
    function handleCommentChange(e){
        setComment(e.target.value)
    }
    function handlePaymentChange(e){
        setPayment(e.target.value)
    }
    return (
        <div>
            <input value={name} onChange={handleNameChange} />
            <p>Name : {name}</p>
            <textarea value={comment} onChange={handleCommentChange} placeholder="Enter additional instructions"></textarea>
            <p>comment: {comment}</p>

            <select value={payment} onChange={handlePaymentChange}>
                <option value="">Select an option</option>
                <option value="visa">Visa</option>
                <option value="mastercard">mastercard</option>
            </select>
            <p>Payment type: {payment}</p>
        </div>
    )
}