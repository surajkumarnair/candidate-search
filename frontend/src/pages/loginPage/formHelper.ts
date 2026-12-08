import * as yup from 'yup';

export type LoginFormValues = {
	email: string;
	password: string;
};

export const loginSchema = yup.object({
	email: yup.string().trim().required('Email is required!').email('Invalid email!'),
	password: yup.string().required('Password is required!'),
});

export const loginDefaultValues: LoginFormValues = {
	email: 'anjali@example.com',
	password: 'CsDemo#Safe9247',
};
