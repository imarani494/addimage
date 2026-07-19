import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Alert,
    ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { loginUser, clearError } from '../redux/slices/authSlice';
import { AuthStackParamList } from '../types';
import { validateLoginForm, LoginErrors } from '../utils/validation';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';

type Props = {
    navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
};

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
    const theme = useTheme();
    const dispatch = useAppDispatch();
    const { isLoading } = useAppSelector(s => s.auth);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<LoginErrors>({});

    const handleLogin = async () => {
        const validationErrors = validateLoginForm({ email, password });
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});

        const result = await dispatch(
            loginUser({ email: email.trim().toLowerCase(), password }),
        );

        if (loginUser.rejected.match(result)) {
            Alert.alert('Login Failed', result.payload as string);
        }
    };

    const clearFieldError = useCallback(
        (field: keyof LoginErrors) => setErrors(e => ({ ...e, [field]: undefined })),
        [],
    );

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                style={[styles.scroll, { backgroundColor: theme.background }]}
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
            >
                {/* Logo / Header */}
                <View style={styles.hero}>
                    <View style={[styles.logoCircle, { backgroundColor: theme.primaryLight }]}>
                        <Text style={styles.logoEmoji}>🖼️</Text>
                    </View>
                    <Text style={[styles.title, { color: theme.text }]}>Gallery App</Text>
                    <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                        Sign in to continue
                    </Text>
                </View>

                {/* Card */}
                <View style={[styles.card, { backgroundColor: theme.surface }]}>
                    <AppInput
                        label="Email Address"
                        value={email}
                        onChangeText={v => {
                            setEmail(v);
                            clearFieldError('email');
                        }}
                        error={errors.email}
                        placeholder="your@email.com"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                    <AppInput
                        label="Password"
                        value={password}
                        onChangeText={v => {
                            setPassword(v);
                            clearFieldError('password');
                        }}
                        error={errors.password}
                        placeholder="Enter your password"
                        isPassword
                    />

                    <AppButton
                        title="Sign In"
                        onPress={handleLogin}
                        loading={isLoading}
                        style={styles.signInBtn}
                    />
                </View>

                <View style={styles.footer}>
                    <Text style={[styles.footerText, { color: theme.textSecondary }]}>
                        Don't have an account?{' '}
                    </Text>
                    <TouchableOpacity
                        onPress={() => {
                            dispatch(clearError());
                            navigation.navigate('Register');
                        }}
                    >
                        <Text style={[styles.link, { color: theme.primary }]}>
                            Create one
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    scroll: { flex: 1 },
    content: { padding: 20, paddingBottom: 40, justifyContent: 'center', flexGrow: 1 },
    hero: { alignItems: 'center', marginBottom: 32 },
    logoCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,
    },
    logoEmoji: { fontSize: 36 },
    title: { fontSize: 28, fontWeight: '700' },
    subtitle: { fontSize: 15, marginTop: 6 },
    card: {
        borderRadius: 20,
        padding: 24,
        elevation: 2,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
    },
    signInBtn: { marginTop: 8 },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    footerText: { fontSize: 14 },
    link: { fontSize: 14, fontWeight: '600' },
});
