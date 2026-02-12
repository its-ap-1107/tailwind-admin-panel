import React from "react";

const Dashboard = () => {
    return (
        <div>
            <h2 className="mb-4 text-2xl font-semibold">Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="bg-white rounded-xl shadow-sm border-none p-5">
                    <h6 className="text-gray-500 text-sm mb-2">Total Users</h6>
                    <p className="text-4xl font-semibold">120</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border-none p-5">
                    <h6 className="text-gray-500 text-sm mb-2">Active Sessions</h6>
                    <p className="text-4xl font-semibold">32</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border-none p-5">
                    <h6 className="text-gray-500 text-sm mb-2">New Users (30d)</h6>
                    <p className="text-4xl font-semibold">18</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
