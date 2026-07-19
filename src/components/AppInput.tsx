import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    TextInputProps,
    ViewStyle,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface Props extends TextInputProps {
    label: string;
    error?: string;
    containerStyle?: ViewStyle;
    rightIcon?: React.ReactNode;
    isPassword?: boolean;
}

export const AppInput: React.FC<Props> = ({
    label,
    error,
    containerStyle,
    rightIcon,
    isPassword = false,
    ...rest
}) => {
    const theme = useTheme();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={[styles.container, containerStyle]}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>{label}</Text>
            <View
                style={[
                    styles.inputWrapper,
                    {
                        backgroundColor: theme.inputBg,
                        borderColor: error ? theme.error : theme.border,
                    },
                ]}
            >
                <TextInput
                    style={[styles.input, { color: theme.text }]}
                    placeholderTextColor={theme.textSecondary}
                    secureTextEntry={isPassword && !showPassword}
                    {...rest}
                />
                {isPassword ? (
                    <TouchableOpacity
                        onPress={() => setShowPassword(v => !v)}
                        style={styles.eye}
                    >
                        <Text style={{ color: theme.textSecondary, fontSize: 13 }}>
                            {showPassword ? 'Hide' : 'Show'}
                        </Text>
                    </TouchableOpacity>
                ) : (
                    rightIcon
                )}
            </View>
            {error ? (
                <Text style={[styles.error, { color: theme.error }]}>{error}</Text>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { marginBottom: 14 },
    label: { fontSize: 13, fontWeight: '500', marginBottom: 6 },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 14,
        height: 50,
    },
    input: { flex: 1, fontSize: 15 },
    eye: { paddingHorizontal: 4 },
    error: { fontSize: 12, marginTop: 4 },
});
