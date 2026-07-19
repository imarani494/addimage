import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface Props {
    title: string;
    onPress: () => void;
    loading?: boolean;
    disabled?: boolean;
    variant?: 'primary' | 'outline' | 'danger';
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const AppButton: React.FC<Props> = ({
    title,
    onPress,
    loading = false,
    disabled = false,
    variant = 'primary',
    style,
    textStyle,
}) => {
    const theme = useTheme();

    const bgColor =
        variant === 'primary'
            ? theme.primary
            : variant === 'danger'
                ? theme.error
                : 'transparent';

    const txtColor =
        variant === 'outline' ? theme.primary : theme.textInverse;

    const borderColor = variant === 'outline' ? theme.primary : bgColor;

    return (
        <TouchableOpacity
            style={[
                styles.btn,
                {
                    backgroundColor: bgColor,
                    borderColor,
                    borderWidth: variant === 'outline' ? 1.5 : 0,
                    opacity: disabled || loading ? 0.6 : 1,
                },
                style,
            ]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator color={txtColor} size="small" />
            ) : (
                <Text style={[styles.txt, { color: txtColor }, textStyle]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    btn: {
        height: 50,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    txt: {
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.3,
    },
});
