import React, { useContext, useEffect, useState } from "react";
import { authSvc } from "../auth/auth.service";
import { chatSvc } from "./ChatService";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";
import socket from "../../config/socketConfig";

const ChatPage = () => {
    const [user, setUser] = useState();
    const [selectedUser, setSelectedUser] = useState();
    const [chatDetail, setChatDetail] = useState();
    const [message, setMessage] = useState();

    const {
        auth: { loggedInUser },
    } = useContext(AuthContext);

    const loadUsers = async () => {
        try {
            const response = await authSvc.getUsersByRole();

            setUser(response.data);
        } catch (exception) {}
    };

    const getChatDetail = async () => {
        try {
            const response = await chatSvc.listMyChatDetails(selectedUser._id);
            setChatDetail(response.data);
        } catch (exception) {}
    };

    const onNewMessageReceived = async (data) => {
        try {
            const response = await chatSvc.listMyChatDetails(data.sender);
            setChatDetail(response.data);
        } catch (exception) {}
    };

    useEffect(() => {
        getChatDetail();

        const onConnect = () => {
            // console.log("new user connected");
        };

        socket.on("connect", onConnect);

        socket.on("newMessageReceived", onNewMessageReceived);

        return () => {
            socket.off("connect", onConnect);
            socket.off("newMessageReceived", onNewMessageReceived);
        };
    }, [selectedUser]);

    const sendMessage = async () => {
        try {
            const payload = {
                message: message,
                receiver: selectedUser._id,
            };
            const response = await chatSvc.createChat(payload);

            setChatDetail(response.data);

            socket.emit("newMessage", { sender: loggedInUser._id, receiver: selectedUser._id });
        } catch (exception) {
            toast.error("Error sending message.");
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    return (
        <div className={`flex min-h-screen bg-gray-100 dark:bg-gray-900`}>
            <div className="w-1/4 bg-white dark:bg-gray-800 shadow-lg flex flex-col max-h-screen">
                <div className="p-4 border-b dark:border-gray-700">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Contacts</h2>
                </div>
                <ul className="flex-1 divide-y divide-gray-200 dark:divide-gray-700 overflow-y-auto scrollbar">
                    {user &&
                        user.map((contact, index) => (
                            <li
                                onClick={() => setSelectedUser(contact)}
                                key={index}
                                className={`flex items-center p-4 hover:bg-blue-100 dark:hover:bg-blue-800 cursor-pointer space-x-4 transition duration-300 ${
                                    selectedUser && selectedUser._id === contact._id ? "bg-blue-500 dark:bg-blue-700 text-white" : ""
                                }`}
                            >
                                <img src={contact.image} alt={contact.name} className="w-12 h-12 rounded-full object-cover shadow-md" />
                                <span className="text-gray-700 dark:text-gray-300 font-medium">{contact.name}</span>
                            </li>
                        ))}
                </ul>
            </div>

            <div className="flex-1 flex flex-col  max-h-screen">
                {selectedUser ? (
                    <>
                        <div className="p-4 bg-white dark:bg-gray-800 shadow flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Chat with {selectedUser.name}</h2>
                            <img src={selectedUser.image} alt={selectedUser.name} className="w-10 h-10 rounded-full object-cover" />
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900 scrollbar">
                            {chatDetail && chatDetail.length ? (
                                <>
                                    {chatDetail.map((message, idx) => (
                                        <div key={idx} className={`flex ${message.sender._id === loggedInUser._id ? "justify-end" : ""} space-x-2`}>
                                            <div className="flex flex-col max-w-xs space-y-1">
                                                <div
                                                    className={`px-4 py-2 rounded-lg text-sm ${
                                                        message.sender._id === loggedInUser._id
                                                            ? "bg-blue-500 text-white"
                                                            : "bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
                                                    }`}
                                                >
                                                    {message.message}
                                                </div>

                                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                                    {new Date().toLocaleDateString([], { weekday: "short" })}{" "}
                                                    {new Date().toLocaleTimeString([], {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                        hour12: true,
                                                    })}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </>
                            ) : (
                                <div className="text-center text-gray-600 dark:text-gray-400">Start chatting!</div>
                            )}
                        </div>

                        <div className="p-4 bg-white dark:bg-gray-800 border-t dark:border-gray-700 flex items-center space-x-4">
                            <input
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                type="text"
                                placeholder="Type your message here..."
                                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300 dark:focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100 dark:placeholder-gray-400"
                            />
                            <button onClick={sendMessage} className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-300">
                                Send
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center flex-1">
                        <div className="text-center text-gray-600 dark:text-gray-400">
                            <p>Select a user to start chatting.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChatPage;
