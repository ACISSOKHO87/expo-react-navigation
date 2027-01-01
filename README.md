# Expo with React Navigation

This is a minimal starter template for React Native apps using Expo and React Navigation.

It includes the following:

## Getting Started

1. Create a new project using this template:

    ```sh
    npx create-expo-app@latest --template react-navigation/template
    ```

2. Edit the `app.json` file to configure the `name`, `slug`, `scheme` and bundle identifiers (`ios.bundleIdentifier` and `android.bundleIdentifier`) for your app.

3. Edit the `src/App.tsx` file to start working on your app.

## Running the app

- Install the dependencies:

    ```sh
    npm install
    ```

- Start the development server:

    ```sh
    npm start
    ```

- Build and run iOS and Android development builds:

    ```sh
    npm run ios
    # or
    npm run android
    ```

- In the terminal running the development server, press `i` to open the iOS simulator, `a` to open the Android device or emulator, or `w` to open the web browser.

## Notes

This project uses a [development build](https://docs.expo.dev/develop/development-builds/introduction/) and cannot be run with [Expo Go](https://expo.dev/go). To run the app with Expo Go, edit the `package.json` file, remove the `expo-dev-client` package and `--dev-client` flag from the `start` script.

We highly recommend using the development builds for normal development and testing.

The `ios` and `android` folder are gitignored in the project by default as they are automatically generated during the build process ([Continuous Native Generation](https://docs.expo.dev/workflow/continuous-native-generation/)). This means that you should not edit these folders directly and use [config plugins](https://docs.expo.dev/config-plugins/) instead. However, if you need to edit these folders, you can remove them from the `.gitignore` file so that they are tracked by git.

## Resources

- [React Navigation documentation](https://reactnavigation.org/)
- [Expo documentation](https://docs.expo.dev/)

---

Demo assets are from [lucide.dev](https://lucide.dev/)

## Installing dependences

This will install versions of these libraries that are compatible with your Expo SDK version.

```
npx expo install react-native-screens react-native-safe-area-context
```

the native stack navigator library

```
npm install @react-navigation/native-stack
```

The @react-navigation/elements library provides components designed to work with React Navigation.

```
npm install @react-navigation/elements
```

## Using Link or Butoon components

The simplest way to navigate is using the Link component from @react-navigation/native or the Button component from @react-navigation/elements

## Passing parameters to routers

Pass params as the second argument to navigation methods:
`navigation.navigate('RouteName', { /* params go here */ })`

Read params from `route.params` inside the screen component.

Params should contain the minimal information required to show a screen:

- Data to identify what to display (e.g. user id, item id)
- Screen-specific state (e.g. sort order, filters, page numbers)

Good examples of params:

- IDs: `navigation.navigate('Profile', { userId: 'jane' })`
- Sorting/filtering: `navigation.navigate('Feeds', { sortBy: 'latest' })`
- Pagination: `navigation.navigate('Chat', { beforeTime: 1603897152675 })`
- Input data: `navigation.navigate('ComposeTweet', { title: 'Hello world!' })`

## Header buttons

Buttons can be added to the header using `headerLeft` and `headerRight` in `options`
To make header buttons interact with screen state, use `navigation.setOptions` inside the screen component

## Passing params to a screen in a nested navigator

You can also pass params by specifying a params key:

```
navigation.navigate('More', {
  screen: 'Messages',
  params: { user: 'jane' },
})
```

If the navigator was already rendered, navigating to another screen will push a new screen in case of stack navigator.

You can follow a similar approach for deeply nested screens. Note that the second argument to navigate here is just params, so you can do something like:

```
navigation.navigate('Home', {
  screen: 'Settings',
  params: {
    screen: 'Sound',
    params: {
      screen: 'Media',
    },
  },
});
```

## Best practices when nesting

Minimize nesting as much as possible. Nesting has many downsides:

- Deeply nested view hierarchy can cause memory and performance issues on lower end devices
- Nesting the same type of navigator (e.g. tabs inside tabs, drawer inside drawer etc.) leads to a confusing UX
- With excessive nesting, code becomes difficult to follow when navigating to nested screens, configuring deep links etc.

Think of nesting as a way to achieve the UI you want, not a way to organize your code. To group screens for organization, use the Group component for dynamic configuration or groups property for static configuration.

```
const MyStack = createNativeStackNavigator({
  screens: {
    // Common screens
  },
  groups: {
    // Common modal screens
    Modal: {
      screenOptions: {
        presentation: 'modal',
      },
      screens: {
        Help,
        Invite,
      },
    },
    // Screens for logged in users
    User: {
      if: useIsLoggedIn,
      screens: {
        Home,
        Profile,
      },
    },
    // Auth screens
    Guest: {
      if: useIsGuest,
      screens: {
        SignIn,
        SignUp,
      },
    },
  },
});
```
