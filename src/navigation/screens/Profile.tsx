import { StyleSheet, Text, View } from "react-native";
import {
    useNavigation,
    type StaticScreenProps,
} from "@react-navigation/native";
import { Button } from "@react-navigation/elements";

type Props = StaticScreenProps<{
    name: string;
}>;
export function ProfileScreen({ route }: Props) {
    return (
        <View style={styles.container}>
            <Text>Profile Screen</Text>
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
