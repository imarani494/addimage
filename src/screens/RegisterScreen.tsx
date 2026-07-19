import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { registerUser, clearError } from '../redux/slices/authSlice';
import { AuthStackParamList } from '../types';
import { validateRegisterForm, RegisterErrors } from '../utils/validation';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';
import { RadioGroup } from '../components/RadioGroup';
import { CityDropdown } from '../components/CityDropdown';

type Props = {
    navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'>;
};

const GENDER_OPTIONS = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' },
];

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
    const theme = useTheme();
    const dispatch = useAppDispatch();
    const { isLoading } = useAppSelector(s => s.auth);

    const [form, setForm] = useState({
        fullName: '',
        email: '',
        gender: '',
        mobile: '',
        address: '',
        city: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<RegisterErrors>({});

    const update = useCallback((field: string, value: string) => {
        setForm(f => ({ ...f, [field]: value }));
        setErrors(e => ({ ...e, [field]: undefined }));
    }, []);

    const handleRegister = async () => {
        const validationErrors = validateRegisterForm(form);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const result = await dispatch(
            registerUser({
                fullName: form.fullName.trim(),
                email: form.email.trim().toLowerCase(),
                gender: form.gender as 'male' | 'female' | 'other',
                mobile: form.mobile.trim(),
                address: form.address.trim(),
                city: form.city,
                password: form.password,
            }),
        );

        if (registerUser.rejected.match(result)) {
            Alert.alert('Registration Failed', result.payload as string);
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                style={[styles.scroll, { backgroundColor: theme.background }]}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.header}>
                    <Text style={[styles.title, { color: theme.text }]}>Create Account</Text>
                    <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                        Join us today — it's free!
                    </Text>
                </View>

                <View style={[styles.form, { backgroundColor: theme.surface }]}>
                    <AppInput
                        label="Full Name"
                        value={form.fullName}
                        onChangeText={v => update('fullName', v)}
                        error={errors.fullName}
                        placeholder="John Doe"
                        autoCapitalize="words"
                    />
                    <AppInput
                        label="Email Address"
                        value={form.email}
                        onChangeText={v => update('email', v)}
                        error={errors.email}
                        placeholder="john@example.com"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <RadioGroup
                        label="Gender"
                        options={GENDER_OPTIONS}
                        value={form.gender}
                        onChange={v => update('gender', v)}
                        error={errors.gender}
                    />
                    <AppInput
                        label="Mobile Number"
                        value={form.mobile}
                        onChangeText={v => update('mobile', v)}
                        error={errors.mobile}
                        placeholder="10-digit number"
                        keyboardType="number-pad"
                        maxLength={10}
                    />
                    <AppInput
                        label="Address"
                        value={form.address}
                        onChangeText={v => update('address', v)}
                        error={errors.address}
                        placeholder="Street / Area"
                        multiline
                        numberOfLines={2}
                    />
                    <CityDropdown
                        value={form.city}
                        onChange={v => update('city', v)}
                        error={errors.city}
                    />
                    <AppInput
                        label="Password"
                        value={form.password}
                        onChangeText={v => update('password', v)}
                        error={errors.password}
                        placeholder="Min 6 characters"
                        isPassword
                    />
                    <AppInput
                        label="Confirm Password"
                        value={form.confirmPassword}
                        onChangeText={v => update('confirmPassword', v)}
                        error={errors.confirmPassword}
                        placeholder="Re-enter password"
                        isPassword
                    />
                    <AppButton
                        title="Register"
                        onPress={handleRegister}
                        loading={isLoading}
                        style={styles.registerBtn}
                    />
                </View>

                <View style={styles.footer}>
                    <Text style={[styles.footerText, { color: theme.textSecondary }]}>
                        Already have an account?{' '}
                    </Text>
                    <TouchableOpacity
                        onPress={() => {
                            dispatch(clearError());
                            navigation.navigate('Login');
                        }}
                    >
                        <Text style={[styles.link, { color: theme.primary }]}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    scroll: { flex: 1 },
    content: { padding: 20, paddingBottom: 40 },
    header: { alignItems: 'center', marginVertical: 28 },
    title: { fontSize: 28, fontWeight: '700' },
    subtitle: { fontSize: 15, marginTop: 6 },
    form: {
        borderRadius: 20,
        padding: 20,
        elevation: 2,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
    },
    registerBtn: { marginTop: 8 },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    footerText: { fontSize: 14 },
    link: { fontSize: 14, fontWeight: '600' },
});
