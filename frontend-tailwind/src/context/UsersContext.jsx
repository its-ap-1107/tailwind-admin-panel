import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthProvider';
import {
    getUsers,
    createUser,
    updateUser as updateUserApi,
    patchUser as patchUserApi,
    deleteUser as deleteUserApi,
} from '../api/usersApi';

export const UsersContext = createContext();

export const UsersProvider = ({ children }) => {
    const { authCredentials } = useContext(AuthContext);

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        if (!authCredentials) {
            setUsers([]);
            return;
        }

        const fetchUsers = async () => {
            setLoading(true);
            try {
                const res = await getUsers(); // fetch from backend
                const normalisedUsers = res.data.map((user) => ({
                    ...user,
                    age: user.age || null,
                    gender: user.gender || null,
                    status: user.status || 'Active',
                    address: {
                        ...(user.address || {}),
                        country: user.address?.country || user.country || 'Unknown',
                        city: user.address?.city || user.city || '',
                    },
                }));

                setUsers(normalisedUsers);
            } catch (err) {
                console.error('Failed to fetch users', err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [authCredentials]);



    const addUser = async (user) => {
        try {
            const enrichedUser = {
                ...user,
                age: user.age || null,
                gender: user.gender || null,
                status: user.status || 'Active',
                address: {
                    ...(user.address || {}),
                    country: user.address?.country || user.country || 'Unknown',
                    city: user.address?.city || user.city || '',
                },
            };

            const res = await createUser(enrichedUser); // backend call
            setUsers((prev) => [...prev, res.data]); // update state with backend-generated id
        } catch (err) {
            console.error('Failed to add user', err);
        }
    };


    const updateUser = async (updatedUser) => {
        try {
            const enrichedUser = {
                ...updatedUser,
                age: updatedUser.age || null,
                gender: updatedUser.gender || null,
                status: updatedUser.status || 'Active',
                address: {
                    ...(updatedUser.address || {}),
                    country: updatedUser.address?.country || updatedUser.country || 'Unknown',
                    city: updatedUser.address?.city || updatedUser.city || '',
                },
            };

            const res = await updateUserApi(enrichedUser.id, enrichedUser); // backend call
            setUsers((prev) =>
                prev.map((u) => (u.id === enrichedUser.id ? res.data : u))
            );
        } catch (err) {
            console.error('Failed to update user', err);
        }
    };


    const patchUser = async (id, data) => {
        try {
            const res = await patchUserApi(id, data);
            setUsers((prev) =>
                prev.map((u) => (u.id === id ? res.data : u))
            );
        } catch (err) {
            console.error('Failed to patch user', err);
        }
    };


    const deleteUser = async (id) => {
        try {
            await deleteUserApi(id);
            setUsers((prev) => prev.filter((u) => u.id !== id));
        } catch (err) {
            console.error('Failed to delete user', err);
        }
    };

    return (
        <UsersContext.Provider
            value={{
                users,
                loading,
                addUser,
                updateUser,
                patchUser,
                deleteUser,
            }}
        >
            {children}
        </UsersContext.Provider>
    );
};
