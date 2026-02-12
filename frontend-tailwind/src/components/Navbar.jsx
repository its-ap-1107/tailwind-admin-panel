import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthProvider';
import { useNavigate } from 'react-router-dom';


const Navbar = () => {
    const navigate = useNavigate();
    const { authCredentials, logout } = useContext(AuthContext);
    const [showDropdown, setShowDropdown] = useState(false);

    const toggleDropdown = () => setShowDropdown(prev => !prev);

    const handleLogout = () => {
        logout();
        navigate("/login");
        setShowDropdown(false);
    };

    return (
        <nav className="flex justify-between items-center px-6 py-2 bg-gray-900 text-gray-50 sticky top-0 z-10 shadow-lg">
            <div className="navbar-left">
                <h3 className="m-0 font-semibold tracking-wide">Admin Panel</h3>
            </div>

            <div className="relative">
                <div
                    className="cursor-pointer text-2xl select-none rounded-full w-9 h-9 flex items-center justify-center bg-gray-700 hover:bg-gray-600 transition-colors"
                    onClick={toggleDropdown}
                >
                    <i className="bi bi-person-circle"></i>
                </div>

                {showDropdown && (
                    <div className="absolute right-0 top-11 w-56 bg-white text-gray-900 rounded-xl shadow-2xl z-50 p-3">
                        <div className="border-b border-gray-200 pb-2 mb-2 text-sm">
                            <p className="font-bold">{authCredentials?.name || 'Admin'}</p>
                            <p className="text-gray-600">{authCredentials?.email || 'admin@example.com'}</p>
                        </div>
                        <button
                            className="w-full px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
