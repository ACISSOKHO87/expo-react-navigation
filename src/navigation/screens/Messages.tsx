import { StyleSheet, Text, View } from "react-native";
import {
    useNavigation,
    type StaticScreenProps,
} from "@react-navigation/native";
import * as React from "react";

export function MessagesScreen() {
    const navigation = useNavigation();

    React.useEffect(() => {
        const unsubscribe = navigation
            .getParent("MyTabs")
            ?.addListener("tabPress" as any, () => {
                // Do something
                alert("Tab pressed");
            });

        return unsubscribe;
    }, [navigation]);

    return (
        <View style={styles.container}>
            <Text>Messages Screen</Text>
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
