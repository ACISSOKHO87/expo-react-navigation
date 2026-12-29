import { HeaderButton, Text } from "@react-navigation/elements";
import { createStaticNavigation } from "@react-navigation/native";
import {
    createNativeStackNavigator,
    createNativeStackScreen,
} from "@react-navigation/native-stack";
import { HomeScreen } from "./screens/Home";
import { DetailsScreen } from "./screens/Details";
import { NotFound } from "./screens/NotFound";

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
        },
        Details: DetailsScreen,
    },
});

export const Navigation = createStaticNavigation(RootStack);

type RootStackType = typeof RootStack;

declare module "@react-navigation/native" {
    interface RootNavigator extends RootStackType {}
}
