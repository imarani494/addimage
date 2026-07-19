import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { AppButton } from './AppButton';

interface Props {
    icon?: string;
    title: string;
    subtitle?: string;
    actionLabel?: string;
    onAction?: () => void;
}

export const EmptyState: React.FC<Props> = ({
    icon = '📭',
    title,
    subtitle,
    actionLabel,
    onAction,
}) => {
    const theme = useTheme();
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>{icon}</Text>
            <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
            {subtitle ? (
                <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                    {subtitle}
                </Text>
            ) : null}
            {actionLabel && onAction ? (
                <AppButton
                    title={actionLabel}
                    onPress={onAction}
                    style={styles.btn}
                />
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { alignItems: 'center', padding: 40 },
    icon: { fontSize: 52, marginBottom: 16 },
    title: { fontSize: 18, fontWeight: '600', textAlign: 'center' },
    subtitle: { fontSize: 14, textAlign: 'center', marginTop: 8, lineHeight: 20 },
    btn: { marginTop: 20, width: 180 },
});
