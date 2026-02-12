import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UsersContext } from '../../context/UsersContext';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';
import { UserSchema } from './UserSchema';

const Create = () => {
    const { addUser, users } = useContext(UsersContext);
    const navigate = useNavigate();

    const {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        isSubmitting,
        resetForm,
    } = useFormik({
        initialValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            age: '',
            gender: '',
            status: 'Active',
            country: '',
            city: '',
        },
        validationSchema: UserSchema,
        onSubmit: (formValues) => {
            const newUser = {
                id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
                firstName: formValues.firstName,
                lastName: formValues.lastName,
                email: formValues.email,
                phone: formValues.phone,
                age: formValues.age ? Number(formValues.age) : null,
                gender: formValues.gender || null,
                status: formValues.status,
                address: {
                    country: formValues.country,
                    city: formValues.city,
                },
            };

            addUser(newUser);
            toast.success('User added successfully');
            resetForm();
            navigate('/dashboard/user');
        },
    });

    const showError = (field) => touched[field] && errors[field];

    return (
        <div className="flex min-h-screen">
            <div className="flex-1 p-5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="mb-4 text-2xl font-semibold">Add New User</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="mb-3">
                                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                                    First Name *
                                </label>
                                <input
                                    id="firstName"
                                    type="text"
                                    name="firstName"
                                    value={values.firstName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="Enter first name"
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${showError('firstName') ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                />
                                {showError('firstName') && (
                                    <small className="text-red-600 text-sm">{errors.firstName}</small>
                                )}
                            </div>

                            <div className="mb-3">
                                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                                    Last Name *
                                </label>
                                <input
                                    id="lastName"
                                    type="text"
                                    name="lastName"
                                    value={values.lastName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="Enter last name"
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${showError('lastName') ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                />
                                {showError('lastName') && (
                                    <small className="text-red-600 text-sm">{errors.lastName}</small>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="mb-3">
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                    Email *
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={values.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="name@company.com"
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${showError('email') ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                />
                                {showError('email') && (
                                    <small className="text-red-600 text-sm">{errors.email}</small>
                                )}
                            </div>

                            <div className="mb-3">
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone
                                </label>
                                <input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    value={values.phone}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="+1 555 123 4567"
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${showError('phone') ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                />
                                {showError('phone') && (
                                    <small className="text-red-600 text-sm">{errors.phone}</small>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="mb-3">
                                <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                                    Age
                                </label>
                                <input
                                    id="age"
                                    type="number"
                                    name="age"
                                    value={values.age}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="Enter age"
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${showError('age') ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                />
                                {showError('age') && (
                                    <small className="text-red-600 text-sm">{errors.age}</small>
                                )}
                            </div>

                            <div className="mb-3">
                                <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
                                    Gender
                                </label>
                                <select
                                    id="gender"
                                    name="gender"
                                    value={values.gender}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${showError('gender') ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                >
                                    <option value="">Select gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                                {showError('gender') && (
                                    <small className="text-red-600 text-sm">{errors.gender}</small>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="mb-3">
                                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                                    Status
                                </label>
                                <select
                                    id="status"
                                    name="status"
                                    value={values.status}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${showError('status') ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Suspended">Suspended</option>
                                </select>
                                {showError('status') && (
                                    <small className="text-red-600 text-sm">{errors.status}</small>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="mb-3">
                                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                                    Country
                                </label>
                                <input
                                    id="country"
                                    type="text"
                                    name="country"
                                    value={values.country}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="Country"
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${showError('country') ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                />
                                {showError('country') && (
                                    <small className="text-red-600 text-sm">{errors.country}</small>
                                )}
                            </div>

                            <div className="mb-3">
                                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                                    City
                                </label>
                                <input
                                    id="city"
                                    type="text"
                                    name="city"
                                    value={values.city}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="City"
                                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${showError('city') ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                />
                                {showError('city') && (
                                    <small className="text-red-600 text-sm">{errors.city}</small>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 mt-4">
                            <button
                                type="button"
                                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
                                onClick={() => navigate('/dashboard/user')}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {isSubmitting ? 'Saving...' : 'Save User'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Create;
