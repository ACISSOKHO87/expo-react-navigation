import { Button } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, View, Text } from "react-native";
import type { StaticScreenProps } from "@react-navigation/native";

// type Props = StaticScreenProps<{
//     itemId: string;
// }>;

export function DetailsScreen() {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <Text>Détails Screen</Text>
            <Button onPress={() => navigation.navigate("Details")}>
                Go to Details... again
            </Button>
            {/* <Button onPressIn={() => navigation.navigate("Home", {})}>
                Go to Home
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
