export const isValidEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
};

export const isValidMobile = (mobile: string): boolean => {
  const re = /^[0-9]{10}$/;
  return re.test(mobile.trim());
};

export interface RegisterErrors {
  fullName?: string;
  email?: string;
  gender?: string;
  mobile?: string;
  address?: string;
  city?: string;
  password?: string;
  confirmPassword?: string;
}

export const validateRegisterForm = (data: {
  fullName: string;
  email: string;
  gender: string;
  mobile: string;
  address: string;
  city: string;
  password: string;
  confirmPassword: string;
}): RegisterErrors => {
  const errors: RegisterErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Full name is required';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!data.gender) {
    errors.gender = 'Please select your gender';
  }

  if (!data.mobile.trim()) {
    errors.mobile = 'Mobile number is required';
  } else if (!/^[0-9]+$/.test(data.mobile.trim())) {
    errors.mobile = 'Mobile number must contain only digits';
  } else if (data.mobile.trim().length !== 10) {
    errors.mobile = 'Mobile number must be exactly 10 digits';
  }

  if (!data.address.trim()) {
    errors.address = 'Address is required';
  }

  if (!data.city) {
    errors.city = 'Please select a city';
  }

  if (!data.password) {
    errors.password = 'Password is required';
  } else if (data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (!data.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
};

export interface LoginErrors {
  email?: string;
  password?: string;
}

export const validateLoginForm = (data: {
  email: string;
  password: string;
}): LoginErrors => {
  const errors: LoginErrors = {};
  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!data.password) {
    errors.password = 'Password is required';
  }
  return errors;
};
