import { Alert, StyleSheet, Text, View } from "react-native";
import {
    useNavigation,
    useFocusEffect,
    type StaticScreenProps,
} from "@react-navigation/native";
import { Button } from "@react-navigation/elements";
import * as React from "react";

export function ProfileScreen() {
    const navigation = useNavigation();

    // React.useEffect(() => {
    //     const unsubscribe = navigation.addListener("focus", () => {
    //         console.log("ProfileScreen focused");
    //     });

    //     return unsubscribe;
    // }, [navigation]);

    // React.useEffect(() => {
    //     const unsubscribe = navigation.addListener("blur", () => {
    //         console.log("ProfileScreen blurred");
    //     });

    //     return unsubscribe;
    // }, [navigation]);
    useFocusEffect(
        React.useCallback(() => {
            // Do something when the screen is focused
            Alert.alert("Focus", "ProfileScreen focus effect");

            return () => {
                // Do something when the screen is unfocused
                // Useful for cleanup functions
                console.log("ProfileScreen focus effect cleanup");
            };
        }, []),
    );
    return (
        <View style={styles.container}>
            <Text>Profile Screen</Text>
            <Button onPress={() => navigation.navigate("Home", {})}>
                Go to Settings
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});
