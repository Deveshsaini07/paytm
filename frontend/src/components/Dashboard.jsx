import { useState, useEffect } from "react";
import axios from "axios";
import Row from "./Row";

function Dashboard() {
    const [currentBalance, setBalance] = useState(0);
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState([]);
    const [details, setDetails] = useState({});
    const [username, setUsername] = useState("");

    // ✅ Fetch current balance
    async function getBalance() {
        try {
            const res = await axios({
                method: "get",
                url: "http://localhost:3000/api/v1/account/balance",
                withCredentials: true,
            });
            return res.data.data.balance;
        } catch (err) {
            console.error("Error fetching balance:", err);
            return 0;
        }
    }

    // ✅ Fetch user details
    async function getDetail() {
        try {
            const res = await axios({
                method: "get",
                url: "http://localhost:3000/api/v1/user/info",
                withCredentials: true,
            });
            return res.data.data;
        } catch (err) {
            console.error("Error fetching user details:", err);
            return {};
        }
    }

    // ✅ Fetch users by firstname search
    async function getUsers() {
        try {
            const res = await axios({
                method: "get",
                url: `http://localhost:3000/api/v1/user/find?firstname=${search}`,
                withCredentials: true,
            });
            return Array.isArray(res.data.data) ? res.data.data : [];
        } catch (err) {
            console.error("Error fetching users:", err);
            return [];
        }
    }

    // ✅ Load balance and user info once
    useEffect(() => {
        async function fetchData() {
            const balance = await getBalance();
            const userDetail = await getDetail();
            setBalance(balance);
            setDetails(userDetail);
            if (userDetail.username) setUsername(userDetail.username);
        }
        fetchData();
    }, []);

    // ✅ Fetch users whenever search changes
    useEffect(() => {
        async function fetchUsers() {
            const result = await getUsers();
            setUsers(result);
        }
        fetchUsers();
    }, [search]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center px-8 py-4 bg-amber-600 text-white shadow-md">
                <h1 className="text-2xl font-bold">Payment App</h1>
                <div className="flex items-center gap-4">
                    <span className="text-lg font-medium">
                        Hello, {username || "User"}
                    </span>
                    <div className="w-10 h-10 flex items-center justify-center bg-white text-amber-700 font-bold rounded-full border-2 border-white">
                        {username ? username[0].toUpperCase() : "U"}
                    </div>
                </div>
            </div>

            {/* Balance Section */}
            <div className="px-8 py-6">
                <div className="bg-white shadow-md rounded-xl p-6 w-full sm:w-[400px]">
                    <h2 className="text-gray-700 font-semibold text-lg mb-2">
                        Your Balance
                    </h2>
                    <p className="text-3xl font-bold text-amber-600">
                        ₹{currentBalance}
                    </p>
                </div>
            </div>

            {/* Users Section */}
            <div className="flex flex-col px-8 py-4 bg-gray-100 grow">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                    Users
                </h2>

                {/* Search Bar */}
                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Search by firstname"
                        className="w-full sm:w-[400px] px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        onChange={(e) => setSearch(e.target.value)}
                        value={search}
                    />
                </div>

                {/* User List */}
                <div className="bg-white shadow rounded-lg divide-y divide-gray-200 w-full sm:w-[400px]">
                    {users.length > 0 ? (
                        users.map((items, index) => (
                            <Row key={index} items={items} />
                        ))
                    ) : (
                        <p className="p-4 text-gray-500 text-center">
                            No users found
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
