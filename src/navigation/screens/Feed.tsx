import { StyleSheet, Text, View } from "react-native";
import * as React from "react";
import {
    useNavigation,
    type StaticScreenProps,
} from "@react-navigation/native";
import { Button } from "@react-navigation/elements";

export function FeedScreen() {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <Text>Feed Screen</Text>
            {/* <Button onPressIn={() => navigation.navigate("Messages")}>
                Go to Messages
            </Button> */}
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
