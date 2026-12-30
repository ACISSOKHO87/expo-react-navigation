import * as React from "react";
import { Text, View, TextInput, StyleSheet } from "react-native";
import {
    createStaticNavigation,
    useNavigation,
} from "@react-navigation/native";
import { Button } from "@react-navigation/elements";

export function CreatePostScreen() {
    const navigation = useNavigation();
    const [postText, setPostText] = React.useState("");

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="What's on your mind?"
                multiline
                style={{
                    height: 200,
                    padding: 10,
                    backgroundColor: "white",
                    borderRadius: 16,
                    borderColor: "#e0e4dd",
                    borderWidth: 1,
                    width: "100%",
                    textAlignVertical: "top",
                }}
                value={postText}
                onChangeText={setPostText}
            />
            <Button
                onPress={() => {
                    // Pass params back to home screen
                    navigation.navigate("Home", { post: postText });
                }}
                style={{ width: "100%" }}
            >
                Done
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        padding: 10,
        gap: 10,
    },
});
