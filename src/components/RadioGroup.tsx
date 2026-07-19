import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface Option {
    label: string;
    value: string;
}

interface Props {
    label: string;
    options: Option[];
    value: string;
    onChange: (val: string) => void;
    error?: string;
}

export const RadioGroup: React.FC<Props> = ({
    label,
    options,
    value,
    onChange,
    error,
}) => {
    const theme = useTheme();

    return (
        <View style={styles.container}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>{label}</Text>
            <View style={styles.row}>
                {options.map(opt => (
                    <TouchableOpacity
                        key={opt.value}
                        style={styles.option}
                        onPress={() => onChange(opt.value)}
                        activeOpacity={0.7}
                    >
                        <View
                            style={[
                                styles.radio,
                                { borderColor: theme.primary },
                            ]}
                        >
                            {value === opt.value && (
                                <View style={[styles.dot, { backgroundColor: theme.primary }]} />
                            )}
                        </View>
                        <Text style={[styles.optLabel, { color: theme.text }]}>
                            {opt.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
            {error ? (
                <Text style={[styles.error, { color: theme.error }]}>{error}</Text>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { marginBottom: 14 },
    label: { fontSize: 13, fontWeight: '500', marginBottom: 8 },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
    option: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    radio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dot: { width: 10, height: 10, borderRadius: 5 },
    optLabel: { fontSize: 15 },
    error: { fontSize: 12, marginTop: 4 },
});
