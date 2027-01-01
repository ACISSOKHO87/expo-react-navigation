import { StyleSheet, View, Text } from "react-native";
import * as React from "react";
import { ExtraDataContext } from "../../App";

import { Link, useNavigation } from "@react-navigation/native";
import { Button } from "@react-navigation/elements";
import type { StaticScreenProps } from "@react-navigation/native";

type Props = StaticScreenProps<{
    post?: string;
}>;

export function HomeScreen({ route }: Props) {
    const navigation = useNavigation();
    const data = React.useContext(ExtraDataContext);
    const [count, setCount] = React.useState(0);
    const post = route.params?.post;
    // Use an effect to monitor the update to params
    React.useEffect(() => {
        if (post) {
            // Post updated, do something with `route.params.post`
            // For example, send the post to the server
            alert("New post: " + post);
        }
    }, [post]);

    React.useEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <Button onPressIn={() => setCount((c) => c + 1)}>
                    Update count
                </Button>
            ),
        });
    }, [navigation]);

    React.useEffect(() => {
        const unsubscribe = navigation.addListener("focus", () => {
            console.log("HomeScreen focused");
        });

        return unsubscribe;
    }, [navigation]);

    React.useEffect(() => {
        const unsubscribe = navigation.addListener("blur", () => {
            console.log("HomeScreen blurred");
        });

        return unsubscribe;
    }, [navigation]);
    return (
        <View style={styles.container}>
            <Text>Home Screen</Text>
            <Text>{data?.user}</Text>
            <Button
                onPress={() =>
                    navigation.setOptions({ title: data?.user ?? "Updated!" })
                }
            >
                Update the title
            </Button>
            {/* <Link screen="Details" params={{ itemId: "42" }}>
                Go to Details
            </Link> */}
            {/* <Button screen="Details">Go to Details</Button> */}
            {/* Using the naviagation object to navigate between screens */}
            <Button onPressIn={() => navigation.navigate("Details")}>
                Go to Details
            </Button>
            <Button onPressIn={() => navigation.navigate("Profile")}>
                Go to Profile
            </Button>

            {/* <Button
                onPress={() =>
                    navigation.navigate("Details", {
                        itemId: "42",
                    })
                }
            >
                Go to Details
            </Button> */}
            {/* <Button onPress={() => navigation.navigate("More")}>
                Go to More
            </Button>
            <Button
                onPress={() =>
                    navigation.navigate("More", { screen: "Messages" })
                }
            >
                Go to Messages
            </Button>
            <Button onPress={() => navigation.navigate("Profile")}>
                Go to Profile
            </Button> */}
            {/* <Button onPress={() => navigation.navigate("CreatePost")}>
                Create post
            </Button> */}
            {post && <Text style={{ margin: 10 }}>Post: {post} </Text>}
            <Text>Count: {count}</Text>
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
