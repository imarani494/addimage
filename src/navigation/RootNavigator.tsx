import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { ImageDetailsScreen } from '../screens/ImageDetailsScreen';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { restoreSession } from '../redux/slices/authSlice';
import { LoadingOverlay } from '../components/LoadingOverlay';
import { useTheme } from '../hooks/useTheme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
    const dispatch = useAppDispatch();
    const theme = useTheme();
    const { isAuthenticated, isLoading } = useAppSelector(s => s.auth);

    useEffect(() => {
        dispatch(restoreSession());
    }, [dispatch]);

    if (isLoading) {
        return <LoadingOverlay message="Loading..." />;
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {!isAuthenticated ? (
                <Stack.Screen name="Auth" component={AuthNavigator} />
            ) : (
                <>
                    <Stack.Screen name="Main" component={MainTabNavigator} />
                    <Stack.Screen
                        name="ImageDetails"
                        component={ImageDetailsScreen}
                        options={{
                            headerShown: true,
                            headerTitle: 'Image Details',
                            headerStyle: { backgroundColor: theme.surface },
                            headerTintColor: theme.text,
                            headerBackTitle: 'Back',
                            presentation: 'card',
                        }}
                    />
                </>
            )}
        </Stack.Navigator>
    );
};
