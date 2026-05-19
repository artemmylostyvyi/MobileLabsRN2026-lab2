import { createStackNavigator } from "@react-navigation/stack";

import MainScreen from "../screens/MainScreen";
import DetailsScreen from "../screens/DetailsScreen";

const Stack = createStackNavigator();

export default function NewsStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Main"
                component={MainScreen}
            />

            <Stack.Screen
                name="Details"
                component={DetailsScreen}
                options={({ route }) => ({
                    title: route.params.item.title,
                })}
            />
        </Stack.Navigator>
    );
}