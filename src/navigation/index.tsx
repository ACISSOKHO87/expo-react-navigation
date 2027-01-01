import { Button, HeaderButton, Text } from "@react-navigation/elements";
import { createStaticNavigation } from "@react-navigation/native";
import {
    createNativeStackNavigator,
    createNativeStackScreen,
} from "@react-navigation/native-stack";
import { HomeScreen } from "./screens/Home";
import { DetailsScreen } from "./screens/Details";
import { NotFound } from "./screens/NotFound";
import { CreatePostScreen } from "./screens/CreatePost";
import { ProfileScreen } from "./screens/Profile";
import { Image } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FeedScreen } from "./screens/Feed";
import { MessagesScreen } from "./screens/Messages";

function LogoTitle() {
    return (
        <Image
            style={{ width: 50, height: 50 }}
            source={require("../assets/newspaper.png")}
        />
    );
}

const MoreTabs = createBottomTabNavigator({
    screens: {
        Feed: FeedScreen,
        Messages: MessagesScreen,
    },
});

const RootStack = createNativeStackNavigator({
    screens: {
        Home: HomeScreen,
        More: {
            screen: MoreTabs,
            options: {
                headerShown: false,
            },
        },
        Profile: {
            screen: ProfileScreen,
            options: {
                presentation: "modal",
                headerTitleAlign: "center",
            },
        },
    },
});

export const Navigation = createStaticNavigation(RootStack);

type RootStackType = typeof RootStack;

declare module "@react-navigation/native" {
    interface RootNavigator extends RootStackType {}
}

// -------------------------------------- Nested navigators don't receive parent's events ----------------------------------

// const HomeStack = createNativeStackNavigator({
//     screens: {
//         Feed: FeedScreen,
//         Messages: MessagesScreen,
//     },
// });

// const RootTabs = createBottomTabNavigator({
//     id: "MyTabs",
//     screens: {
//         Home: {
//             screen: HomeStack,
//             options: {
//                 headerShown: false,
//             },
//         },
//         Profile: {
//             screen: ProfileScreen,
//             options: {
//                 headerTitleAlign: "center",
//             },
//         },
//     },
// });

// export const Navigation = createStaticNavigation(RootTabs);

// type RootStackType = typeof HomeStack;

// declare module "@react-navigation/native" {
//     interface RootNavigator extends RootStackType {}
// }

// -------------------------------------------------- Nesting navigators ----------------------------------

// const HomeTabs = createBottomTabNavigator({
//     screens: {
//         Feed: FeedScreen,
//         Messages: MessagesScreen,
//     },
// });

// const RootStack = createNativeStackNavigator({
//     screens: {
//         Home: {
//             screen: HomeTabs,
//             options: {
//                 headerShown: false,
//             },
//         },
//         Profile: {
//             screen: ProfileScreen,
//             options: {
//                 presentation: "modal",
//                 headerTitleAlign: "center",
//             },
//         },
//     },
// });

// const RootStack = createNativeStackNavigator({
//     initialRouteName: "Home",
//     screenOptions: {
//         headerStyle: {
//             backgroundColor: "teal",
//         },
//         headerTitleStyle: {
//             color: "#fff",
//         },
//         headerTitleAlign: "center",
//     },
//     screens: {
//         Home: {
//             screen: HomeScreen,
//             options: {
//                 headerLeft: () => <></>,
//                 headerRight: () => <Button>Update count</Button>,
//                 // title: "Home",
//                 headerTitle: () => <LogoTitle />,
//                 headerStyle: {
//                     backgroundColor: "#f4511e",
//                 },
//                 headerTintColor: "#fff",
//                 headerTitleStyle: {
//                     fontWeight: "bold",
//                 },
//             },
//         },
//         Profile: {
//             screen: ProfileScreen,
//             options: ({ route }) => ({
//                 title:
//                     (route.params as { name?: string } | undefined)?.name ??
//                     "Profile",
//             }),
//         },
//         Details: DetailsScreen,
//         CreatePost: CreatePostScreen,
//     },
// });

// export const Navigation = createStaticNavigation(RootStack);

// type RootStackType = typeof RootStack;

// declare module "@react-navigation/native" {
//     interface RootNavigator extends RootStackType {}
// }
