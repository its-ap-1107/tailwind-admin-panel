import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';


const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);

    const toggleSidebar = () => setCollapsed(!collapsed);

    const linkClass = ({ isActive }) =>
        `flex items-center px-3 py-2 rounded-lg text-sm transition-all duration-150 ${isActive
            ? 'bg-white/10 text-white'
            : 'text-gray-300 hover:bg-white/10 hover:text-white hover:translate-x-0.5'
        }`;

    return (
        <div className={`bg-gradient-to-b from-gray-800 to-gray-900 text-gray-50 p-4 transition-width overflow-hidden ${collapsed ? 'w-[72px] px-3' : 'w-[230px]'
            }`}
            style={{ height: 'calc(100vh - 56px)' }}
        >
            {/* Header with collapse button */}
            <div className="flex justify-end items-center mb-6 p-2">
                <button
                    className="bg-white text-gray-900 rounded-full px-2.5 py-1 text-xs hover:bg-gray-200 transition-colors"
                    onClick={toggleSidebar}
                >
                    <i className={`bi ${collapsed ? 'bi-chevron-right' : 'bi-chevron-left'}`} />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col">
                <NavLink
                    to="/dashboard"
                    className={linkClass}
                    end
                >
                    <i className="bi bi-house-door text-base" />
                    {!collapsed && <span className="ml-2">Home</span>}
                </NavLink>

                <NavLink
                    to="/dashboard/user"
                    className={linkClass}
                >
                    <i className="bi bi-people text-base" />
                    {!collapsed && <span className="ml-2">User List</span>}
                </NavLink>

                <NavLink
                    to="/dashboard/user/create"
                    className={linkClass}
                >
                    <i className="bi bi-person-plus text-base" />
                    {!collapsed && <span className="ml-2">Add User</span>}
                </NavLink>

                <NavLink
                    to="/dashboard/reports"
                    className={linkClass}
                >
                    <i className="bi bi-bar-chart-line text-base" />
                    {!collapsed && <span className="ml-2">Reports</span>}
                </NavLink>

                <NavLink
                    to="/dashboard/settings"
                    className={linkClass}
                >
                    <i className="bi bi-gear text-base" />
                    {!collapsed && <span className="ml-2">Settings</span>}
                </NavLink>
            </nav>
        </div>
    );
};

export default Sidebar;
