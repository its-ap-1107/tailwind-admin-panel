import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { UsersContext } from "../../context/UsersContext";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import { UserSchema } from "./UserSchema";

const Edit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { users, updateUser } = useContext(UsersContext);

    const {
        values,
        errors,
        touched,
        handleChange,
        handleSubmit,
        setValues,
        isSubmitting,
    } = useFormik({
        initialValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            age: "",
            gender: "",
            status: "Active",
            country: "",
            city: "",
        },
        validationSchema: UserSchema,
        enableReinitialize: true,
        onSubmit: (formValues) => {
            const existingUser = users.find((u) => u.id === Number(id));
            if (!existingUser) {
                toast.error("User not found");
                return;
            }

            updateUser({
                ...existingUser,
                firstName: formValues.firstName,
                lastName: formValues.lastName,
                email: formValues.email,
                phone: formValues.phone,
                age: formValues.age ? Number(formValues.age) : null,
                gender: formValues.gender || null,
                status: formValues.status,
                address: {
                    ...(existingUser.address || {}),
                    country: formValues.country,
                    city: formValues.city,
                },
            });

            toast.success("User updated successfully");
            navigate("/dashboard/user");
        },
    });

    const showError = (field) => touched[field] && errors[field];


    useEffect(() => {
        const user = users.find((u) => u.id === Number(id));

        if (!user) {
            toast.error("User not found");
            navigate("/dashboard/user");
            return;
        }

        setValues({
            firstName: user.firstName || "",
            lastName: user.lastName || "",
            email: user.email || "",
            phone: user.phone || "",
            age: user.age || "",
            gender: user.gender || "",
            status: user.status || "Active",
            country: user.address?.country || "",
            city: user.address?.city || "",
        });
    }, [id, users, navigate, setValues]);

    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-center mb-4 text-2xl font-semibold">Edit User</h2>
            <form
                onSubmit={handleSubmit}
                className="border border-gray-200 shadow-sm p-6 rounded bg-white"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                        <input
                            name="firstName"
                            value={values.firstName}
                            onChange={handleChange}
                            placeholder="Enter first name"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {showError("firstName") && (
                            <small className="text-red-600 text-sm">{errors.firstName}</small>
                        )}
                    </div>

                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                        <input
                            name="lastName"
                            value={values.lastName}
                            onChange={handleChange}
                            placeholder="Enter last name"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {showError("lastName") && (
                            <small className="text-red-600 text-sm">{errors.lastName}</small>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            name="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {showError("email") && (
                            <small className="text-red-600 text-sm">{errors.email}</small>
                        )}
                    </div>

                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input
                            name="phone"
                            value={values.phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {showError("phone") && (
                            <small className="text-red-600 text-sm">{errors.phone}</small>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                        <input
                            name="age"
                            value={values.age}
                            onChange={handleChange}
                            placeholder="Enter age"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {showError("age") && (
                            <small className="text-red-600 text-sm">{errors.age}</small>
                        )}
                    </div>

                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                        <select
                            name="gender"
                            value={values.gender}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Select gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                        {showError("gender") && (
                            <small className="text-red-600 text-sm">{errors.gender}</small>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                            name="status"
                            value={values.status}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Suspended">Suspended</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                        <input
                            name="country"
                            value={values.country}
                            onChange={handleChange}
                            placeholder="Enter country"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                        <input
                            name="city"
                            value={values.city}
                            onChange={handleChange}
                            placeholder="Enter city"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isSubmitting ? "Updating..." : "Update User"}
                </button>
            </form>
        </div>
    );
};

export default Edit;
