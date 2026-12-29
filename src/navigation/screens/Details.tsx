import { Button } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, View, Text } from "react-native";

export function DetailsScreen() {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <Text>Détails Screen</Text>
            <Button onPressIn={() => navigation.navigate("Details")}>
                Go to Details ... again
            </Button>
            <Button onPress={() => navigation.goBack()}>Go back</Button>
            <Button onPressIn={() => navigation.navigate("Home")}>
                Go to Home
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
