import { StyleSheet, View, Text } from "react-native";
import * as React from "react";
import { ExtraDataContext } from "../../App";

import { Link, useNavigation } from "@react-navigation/native";
import { Button } from "@react-navigation/elements";

export function HomeScreen() {
    const navigation = useNavigation();
    const data = React.useContext(ExtraDataContext);
    return (
        <View style={styles.container}>
            <Text>Home Screen</Text>
            <Text>{data?.user}</Text>
            <Link screen="Details">Go to Details</Link>
            {/* <Button screen="Details">Go to Details</Button> */}
            {/* Using the naviagation object to navigate between screens */}
            <Button onPressIn={() => navigation.navigate("Details")}>
                Go to Details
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
