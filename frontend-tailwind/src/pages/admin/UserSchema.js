import * as yup from 'yup';

export const UserSchema = yup.object().shape({
    firstName: yup
        .string()
        .trim()
        .matches(
            /^[A-Za-z\s'-]+$/,
            'First name can only contain letters'
        )
        .required('First name is required'),

    lastName: yup
        .string()
        .trim()
        .matches(
            /^[A-Za-z\s'-]+$/,
            'Last name can only contain letters'
        ).required('Last name is required'),

    email: yup
        .string()
        .email('Enter a valid email')
        .required('Email is required'),

    phone: yup
        .string()
        .matches(/^[0-9+\-\s()]*$/, 'Phone can only contain digits and symbols')
        .max(13, 'Phone is too long')
        .required('Phone is required'),

    age: yup
        .number()
        .typeError('Age must be a number')
        .integer('Age must be a whole number')
        .min(1, 'Age must be at least 1')
        .max(150, 'Age must be less than 150')
        .required('Age is required'),

    gender: yup
        .string()
        .oneOf(['male', 'female', 'other'], 'Invalid gender')
        .required('Gender is required'),

    status: yup
        .string()
        .oneOf(['Active', 'Inactive', 'Suspended'], 'Invalid status')
        .required('Status is required'),

    country: yup
        .string()
        .trim()
        .max(100, 'Country is too long')
        .required('Country is required'),

    city: yup
        .string()
        .trim()
        .max(100, 'City is too long')
        .required('City is required'),
});
