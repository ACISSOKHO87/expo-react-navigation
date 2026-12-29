import { StyleSheet, View, Text } from "react-native";
import * as React from "react";
import { ExtraDataContext } from "../../App";
export function HomeScreen() {
    const data = React.useContext(ExtraDataContext);
    return (
        <View style={styles.container}>
            <Text>Home Screen</Text>
            <Text>{data?.user}</Text>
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
