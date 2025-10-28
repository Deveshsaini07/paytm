import axios from "axios";
import {useNavigate} from 'react-router-dom'

function Row({ items }) {
    const firstname = items.firstname;
    const navigate = useNavigate();

    function transfer(){
        try {
            navigate('/send',{state:items})
        } catch (error) {
            alert('transaction failed')
        }
    }

    return (
        <div className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors duration-150">
            {/* User Info */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-amber-600 text-white font-bold rounded-full">
                    {firstname[0].toUpperCase()}
                </div>
                <div className="text-gray-800 font-medium">{firstname}</div>
            </div>

            {/* Action Button */}
            <button 
            className="px-3 py-1 text-sm font-semibold text-white bg-amber-600 rounded-lg hover:bg-amber-700 transition-all duration-200 shadow"
            onClick={transfer}
            >
                Send Money
            </button>
        </div>
    );
}

export default Row;
