import { createDrawerNavigator } from "@react-navigation/drawer";

import NewsStack from "./NewsStack";
import ContactsScreen from "../screens/ContactsScreen";

import CustomDrawer from "../components/CustomDrawer";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {

    return (

        <Drawer.Navigator

            drawerContent={(props) => (
                <CustomDrawer {...props} />
            )}

        >

            <Drawer.Screen
                name="Новини"
                component={NewsStack}
            />

            <Drawer.Screen
                name="Контакти"
                component={ContactsScreen}
            />

        </Drawer.Navigator>
    );
}