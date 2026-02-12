import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
import { useFormik } from "formik";
import { AuthSchema } from "./AuthSchema";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const { handleChange, handleSubmit, values, errors, touched, isSubmitting } =
        useFormik({
            initialValues: {
                email: "",
                password: "",
            },
            validationSchema: AuthSchema,
            onSubmit: (formValues) => {
                login({
                    email: formValues.email,
                    password: formValues.password,
                    name: "Admin",
                });

                toast.success("Logged in");
                navigate("/dashboard");
            },
        });

    const showError = (field) => touched[field] && errors[field];

    return (
        <div className="bg-gray-800 min-h-screen flex items-center justify-center">
            <div className="flex items-center justify-center w-full px-4" style={{ minHeight: "100vh" }}>
                <div className="bg-white/95 p-8 rounded-lg shadow-2xl w-full max-w-md">
                    <h1 className="text-center mb-4 text-2xl font-bold">User Management</h1>
                    <h2 className="text-center mb-6 text-xl text-gray-700">Admin Login</h2>

                    <form
                        onSubmit={handleSubmit}
                        className="border border-gray-200 shadow-sm p-6 rounded bg-white"
                    >
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input
                                name="email"
                                type="email"
                                value={values.email}
                                onChange={handleChange}
                                placeholder="admin@example.com"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            {showError("email") && (
                                <small className="text-red-600 text-sm">{errors.email}</small>
                            )}
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input
                                name="password"
                                type="password"
                                value={values.password}
                                onChange={handleChange}
                                placeholder="Enter password"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            {showError("password") && (
                                <small className="text-red-600 text-sm">{errors.password}</small>
                            )}
                        </div>

                        <button
                            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            type="submit"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Logging in..." : "Login"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
