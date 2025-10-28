import { useLocation } from "react-router-dom";
import {useState} from 'react'
import axios from 'axios'

function Transfer() {

    const [amount,setAmount] = useState(0);

    const location = useLocation();
    const recipient = location.state;
    console.log(recipient);
    const userId = recipient._id;
    const firstname = recipient.firstname;
    const lastname = recipient.lastname;
    const fullname = firstname[0].toUpperCase()+firstname.slice(1)+' '+lastname;

    async function sendMoney(){
        try {
            console.log(amount);
            console.log(userId);
            
            await axios({
                method:'post',
                url:`http://localhost:3000/api/v1/account/transfer/${userId}`,
                data:{
                    "amount":amount
                },
                withCredentials:true,
            })
        } catch (error) {
            console.log(error.response.data.msg);
            
            alert(`transaction failed : ${error.response.data.msg}`)
        }
    }
    



    return (
        <div className="flex justify-center items-center min-h-screen bg-linear-to-r from-gray-300 to-gray-500">
            <div className="bg-white shadow-lg rounded-2xl p-8 w-[90%] sm:w-[400px] flex flex-col items-center">
                
                {/* Header */}
                <h1 className="text-3xl font-extrabold text-gray-800 mb-4">Send Money</h1>

                {/* Recipient Info */}
                <div className="flex items-center justify-center gap-3 mb-6">
                    <div className="w-12 h-12 flex items-center justify-center bg-amber-600 text-white font-bold rounded-full text-lg">
                        {recipient?.firstname ? recipient.firstname[0].toUpperCase() : "U"}
                    </div>
                    <div className="text-lg font-semibold text-gray-800">
                        {fullname || "Unknown User"}
                    </div>
                </div>

                {/* Amount Input */}
                <div className="w-full mb-6">
                    <label htmlFor="amount" className="block text-gray-700 font-semibold mb-1">
                        Amount
                    </label>
                    <input
                        id="amount"
                        type="number"
                        value={amount}
                        placeholder="Enter amount to send"
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        onChange={(e)=>(
                            setAmount(e.target.value)
                        )}
                    />
                </div>

                {/* Send Button */}
                <button 
                className="w-full py-2 text-lg font-semibold text-white bg-amber-600 rounded-lg hover:bg-amber-700 transition-all duration-200 shadow-md"
                onClick={sendMoney}
                >
                    Send
                </button>
            </div>
        </div>
    );
}

export default Transfer;
