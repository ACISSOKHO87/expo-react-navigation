import { StyleSheet, Text, View } from "react-native";
import * as React from "react";
import {
    useNavigation,
    type StaticScreenProps,
} from "@react-navigation/native";
import { Button } from "@react-navigation/elements";

export function SettingsScreen() {
    const navigation = useNavigation();

    React.useEffect(() => {
        console.log("SettingsScreen mounted");
        return () => console.log("SettingsScreen unmounted");
    }, []);
    return (
        <View style={styles.container}>
            <Text>Settings Screen</Text>
            <Button onPressIn={() => navigation.navigate("Profile")}>
                Got to Profile
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
    },
});
