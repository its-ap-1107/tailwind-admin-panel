import React, { useState } from 'react';

const Settings = () => {
    const [settings, setSettings] = useState({
        name: 'Admin User',
        email: 'admin@company.com',
        notifications: true,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSave = () => {
        console.log('Saved settings:', settings);
        alert('Settings saved successfully');
    };

    return (
        <div className="py-4 max-w-6xl mx-auto">
            <h2 className="mb-4 text-2xl font-semibold">Settings</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Admin Profile */}
                <div className="bg-white rounded-lg shadow-sm mb-4">
                    <div className="bg-gray-50 px-4 py-3 border-b font-semibold">Admin Profile</div>
                    <div className="p-4">
                        <form>
                            <div className="mb-3">
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                    Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    value={settings.name}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={settings.email}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </form>
                    </div>
                </div>

                {/* Notifications */}
                <div className="bg-white rounded-lg shadow-sm mb-4">
                    <div className="bg-gray-50 px-4 py-3 border-b font-semibold">Notifications</div>
                    <div className="p-4">
                        <div className="flex items-center">
                            <input
                                id="notifications"
                                type="checkbox"
                                name="notifications"
                                checked={settings.notifications}
                                onChange={handleChange}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <label htmlFor="notifications" className="ml-2 text-sm text-gray-700">
                                Email notifications for user activity
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Security */}
                <div className="bg-white rounded-lg shadow-sm mb-4">
                    <div className="bg-gray-50 px-4 py-3 border-b font-semibold">Security</div>
                    <div className="p-4">
                        <button className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 mr-2 transition-colors">
                            Change Password
                        </button>
                        <button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors">
                            Logout All Sessions
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    onClick={handleSave}
                >
                    Save Settings
                </button>
            </div>
        </div>
    );
};

export default Settings;
