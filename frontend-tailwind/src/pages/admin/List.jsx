import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UsersContext } from '../../context/UsersContext';

const List = () => {
    const { users, loading, deleteUser } = useContext(UsersContext);
    const navigate = useNavigate();

    const handleDelete = (id) => {
        alert("user will be deleted")
        deleteUser(id);
    };

    const handleEdit = (id) => {
        navigate(`/dashboard/user/edit/${id}`);
    };

    if (loading) return <div>Loading users...</div>;

    return (
        <div className="p-5">
            <h2 className="mb-4 text-2xl font-semibold">Users</h2>

            <div className="overflow-x-auto">
                <table className="w-full border border-gray-300 bg-white">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border border-gray-300 px-4 py-2 text-left" style={{ width: '70px' }}>ID</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Email</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Phone</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Age</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Gender</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Location</th>
                            <th className="border border-gray-300 px-4 py-2 text-left" style={{ width: '160px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-gray-50">
                                <td className="border border-gray-300 px-4 py-2">{user.id}</td>
                                <td className="border border-gray-300 px-4 py-2">
                                    {user.firstName} {user.lastName}
                                </td>
                                <td className="border border-gray-300 px-4 py-2">{user.email}</td>
                                <td className="border border-gray-300 px-4 py-2">{user.phone || '-'}</td>
                                <td className="border border-gray-300 px-4 py-2">{user.age || '-'}</td>
                                <td className="border border-gray-300 px-4 py-2">{user.gender ? user.gender : '-'}</td>
                                <td className="border border-gray-300 px-4 py-2">{user.status || 'Active'}</td>
                                <td className="border border-gray-300 px-4 py-2">
                                    {user.address?.city || ''}{' '}
                                    {user.address?.city && user.address?.country ? ',' : ''}
                                    {user.address?.country || ''}
                                </td>
                                <td className="border border-gray-300 px-4 py-2">
                                    <button
                                        className="px-3 py-1 text-sm border border-blue-500 text-blue-500 rounded hover:bg-blue-50 mr-2 transition-colors"
                                        onClick={() => handleEdit(user.id)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="px-3 py-1 text-sm border border-red-500 text-red-500 rounded hover:bg-red-50 transition-colors"
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default List;
