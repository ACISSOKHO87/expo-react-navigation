import { HeaderButton, Text } from "@react-navigation/elements";
import { createStaticNavigation } from "@react-navigation/native";
import {
    createNativeStackNavigator,
    createNativeStackScreen,
} from "@react-navigation/native-stack";
import { HomeScreen } from "./screens/Home";
import { DetailsScreen } from "./screens/Details";
import { NotFound } from "./screens/NotFound";
import { CreatePostScreen } from "./screens/CreatePost";

const RootStack = createNativeStackNavigator({
    initialRouteName: "Home",
    screenOptions: {
        headerStyle: {
            backgroundColor: "teal",
        },
    },
    screens: {
        Home: {
            screen: HomeScreen,
            title: "Overview",
            options: {
                headerLeft: () => <></>,
            },
        },
        Details: DetailsScreen,
        CreatePost: CreatePostScreen,
    },
});

export const Navigation = createStaticNavigation(RootStack);

type RootStackType = typeof RootStack;

declare module "@react-navigation/native" {
    interface RootNavigator extends RootStackType {}
}
