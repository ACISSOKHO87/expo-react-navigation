import { Assets as NavigationAssets } from "@react-navigation/elements";
import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import { Asset } from "expo-asset";
import { createURL } from "expo-linking";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";
import { Navigation } from "./navigation";
import { StatusBar } from "react-native";
import * as React from "react";

type DataContextProps = {
    user: string;
};
export const ExtraDataContext = React.createContext<DataContextProps | null>(
    null,
);

Asset.loadAsync([
    ...NavigationAssets,
    require("./assets/newspaper.png"),
    require("./assets/bell.png"),
]);

SplashScreen.preventAutoHideAsync();

const linking = {
    enabled: "auto" as const,
    prefixes: [createURL("/")],
};

export function App() {
    const colorScheme = useColorScheme();

    const theme = colorScheme === "dark" ? DarkTheme : DefaultTheme;
    const [user, setUser] = React.useState<string>("Abdoulaye CISSOKHO");
    return (
        <ExtraDataContext value={{ user }}>
            <StatusBar barStyle="auto" />
            <Navigation
                theme={theme}
                linking={linking}
                onReady={() => {
                    SplashScreen.hideAsync();
                }}
            />
        </ExtraDataContext>
    );
}
