import { StyleSheet, Text, View } from "react-native";
import type { StaticScreenProps } from "@react-navigation/native";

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
