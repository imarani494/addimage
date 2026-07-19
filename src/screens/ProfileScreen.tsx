import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Image,
    TouchableOpacity,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { updateProfile, logoutUser } from '../redux/slices/authSlice';
import { clearFavorites } from '../redux/slices/gallerySlice';
import { toggleTheme } from '../redux/slices/themeSlice';
import { PREDEFINED_AVATARS } from '../utils/constants';
import { AppInput } from '../components/AppInput';
import { AppButton } from '../components/AppButton';
import { RadioGroup } from '../components/RadioGroup';
import { CityDropdown } from '../components/CityDropdown';
import { AvatarPicker } from '../components/AvatarPicker';

const GENDER_OPTIONS = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' },
];

interface InfoRowProps {
    label: string;
    value?: string;
    theme: any;
    last?: boolean;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value, theme, last }) => (
    <View
        style={[
            styles.infoRow,
            !last && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.border },
        ]}
    >
        <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>{label}</Text>
        <Text style={[styles.infoValue, { color: theme.text }]}>{value || '—'}</Text>
    </View>
);

export const ProfileScreen: React.FC = () => {
    const theme = useTheme();
    const dispatch = useAppDispatch();
    const { currentUser, isLoading } = useAppSelector(s => s.auth);
    const isDark = useAppSelector(s => s.theme.isDark);

    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({
        fullName: currentUser?.fullName ?? '',
        mobile: currentUser?.mobile ?? '',
        address: currentUser?.address ?? '',
        city: currentUser?.city ?? '',
        gender: currentUser?.gender ?? '',
        avatar: currentUser?.avatar ?? '',
    });

    const update = useCallback((field: string, value: string) => {
        setForm(f => ({ ...f, [field]: value }));
    }, []);

    const handleSave = async () => {
        if (!form.fullName.trim()) {
            Alert.alert('Validation', 'Full name cannot be empty');
            return;
        }
        if (form.mobile && form.mobile.length !== 10) {
            Alert.alert('Validation', 'Mobile number must be 10 digits');
            return;
        }
        const result = await dispatch(
            updateProfile({
                id: currentUser!.id,
                fullName: form.fullName.trim(),
                mobile: form.mobile.trim(),
                address: form.address.trim(),
                city: form.city,
                gender: form.gender as 'male' | 'female' | 'other',
                avatar: form.avatar,
            }),
        );
        if (updateProfile.fulfilled.match(result)) {
            setEditing(false);
            Alert.alert('Saved', 'Profile updated successfully');
        }
    };

    const handleCancel = () => {
        setForm({
            fullName: currentUser?.fullName ?? '',
            mobile: currentUser?.mobile ?? '',
            address: currentUser?.address ?? '',
            city: currentUser?.city ?? '',
            gender: currentUser?.gender ?? '',
            avatar: currentUser?.avatar ?? '',
        });
        setEditing(false);
    };

    const handleLogout = () => {
        Alert.alert('Log Out', 'Are you sure you want to log out?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Log Out',
                style: 'destructive',
                onPress: () => {
                    dispatch(clearFavorites());
                    dispatch(logoutUser());
                },
            },
        ]);
    };

    const avatarUri = PREDEFINED_AVATARS.find(a => a.key === currentUser?.avatar)?.uri;

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                style={[styles.scroll, { backgroundColor: theme.background }]}
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <View style={[styles.header, { backgroundColor: theme.surface }]}>
                    <View style={styles.headerTop}>
                        <Text style={[styles.headerTitle, { color: theme.text }]}>Profile</Text>
                        <TouchableOpacity
                            onPress={() => dispatch(toggleTheme())}
                            style={[styles.themeToggle, { backgroundColor: theme.primaryLight }]}
                        >
                            <Text style={{ fontSize: 16 }}>{isDark ? '☀️' : '🌙'}</Text>
                        </TouchableOpacity>
                    </View>

                    {editing ? (
                        <AvatarPicker
                            selectedKey={form.avatar}
                            onSelect={key => update('avatar', key)}
                        />
                    ) : (
                        <View style={styles.avatarContainer}>
                            {avatarUri ? (
                                <Image source={{ uri: avatarUri }} style={styles.avatar} />
                            ) : (
                                <View style={[styles.avatarPlaceholder, { backgroundColor: theme.primaryLight }]}>
                                    <Text style={styles.avatarEmoji}>
                                        {currentUser?.gender === 'female' ? '👩' : '👤'}
                                    </Text>
                                </View>
                            )}
                        </View>
                    )}

                    <Text style={[styles.displayName, { color: theme.text }]}>
                        {currentUser?.fullName}
                    </Text>
                    <Text style={[styles.displayEmail, { color: theme.textSecondary }]}>
                        {currentUser?.email}
                    </Text>
                </View>

                <View style={[styles.card, { backgroundColor: theme.surface }]}>
                    <View style={styles.cardHeader}>
                        <Text style={[styles.cardTitle, { color: theme.text }]}>Personal Information</Text>
                        {!editing && (
                            <TouchableOpacity onPress={() => setEditing(true)}>
                                <Text style={[styles.editLink, { color: theme.primary }]}>Edit</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    {editing ? (
                        <>
                            <AppInput
                                label="Full Name"
                                value={form.fullName}
                                onChangeText={v => update('fullName', v)}
                                autoCapitalize="words"
                            />
                            <AppInput
                                label="Mobile Number"
                                value={form.mobile}
                                onChangeText={v => update('mobile', v)}
                                keyboardType="number-pad"
                                maxLength={10}
                            />
                            <AppInput
                                label="Address"
                                value={form.address}
                                onChangeText={v => update('address', v)}
                                multiline
                            />
                            <CityDropdown value={form.city} onChange={v => update('city', v)} />
                            <RadioGroup
                                label="Gender"
                                options={GENDER_OPTIONS}
                                value={form.gender}
                                onChange={v => update('gender', v)}
                            />
                            <View style={styles.editActions}>
                                <AppButton title="Cancel" onPress={handleCancel} variant="outline" style={{ flex: 1 }} />
                                <View style={{ width: 12 }} />
                                <AppButton title="Save" onPress={handleSave} loading={isLoading} style={{ flex: 1 }} />
                            </View>
                        </>
                    ) : (
                        <>
                            <InfoRow label="Full Name" value={currentUser?.fullName} theme={theme} />
                            <InfoRow label="Email" value={currentUser?.email} theme={theme} />
                            <InfoRow label="Mobile" value={currentUser?.mobile} theme={theme} />
                            <InfoRow
                                label="Gender"
                                value={
                                    currentUser?.gender
                                        ? currentUser.gender.charAt(0).toUpperCase() + currentUser.gender.slice(1)
                                        : '—'
                                }
                                theme={theme}
                            />
                            <InfoRow label="Address" value={currentUser?.address} theme={theme} />
                            <InfoRow label="City" value={currentUser?.city} theme={theme} last />
                        </>
                    )}
                </View>

                <AppButton title="Log Out" onPress={handleLogout} variant="danger" style={styles.logoutBtn} />
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    scroll: { flex: 1 },
    content: { paddingBottom: 40 },
    header: {
        alignItems: 'center',
        paddingVertical: 24,
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignSelf: 'stretch',
        marginBottom: 16,
    },
    headerTitle: { fontSize: 24, fontWeight: '700' },
    themeToggle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarContainer: { marginBottom: 14 },
    avatar: { width: 90, height: 90, borderRadius: 45 },
    avatarPlaceholder: {
        width: 90,
        height: 90,
        borderRadius: 45,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarEmoji: { fontSize: 40 },
    displayName: { fontSize: 20, fontWeight: '700', marginTop: 4 },
    displayEmail: { fontSize: 14, marginTop: 4 },
    card: {
        marginHorizontal: 16,
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        elevation: 2,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    cardTitle: { fontSize: 16, fontWeight: '600' },
    editLink: { fontSize: 14, fontWeight: '600' },
    infoRow: { paddingVertical: 12 },
    infoLabel: { fontSize: 12, marginBottom: 4 },
    infoValue: { fontSize: 15, fontWeight: '500' },
    editActions: { flexDirection: 'row', marginTop: 8 },
    logoutBtn: { marginHorizontal: 16 },
});
