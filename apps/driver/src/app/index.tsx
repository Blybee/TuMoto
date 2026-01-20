import { Redirect } from 'expo-router';

export default function Index() {
    // TODO: Check if user is authenticated
    const isAuthenticated = false;
    const isVerified = false;

    if (!isAuthenticated) {
        return <Redirect href="/(auth)/welcome" />;
    }

    if (!isVerified) {
        return <Redirect href="/(auth)/verification" />;
    }

    return <Redirect href="/(app)/map" />;
}
