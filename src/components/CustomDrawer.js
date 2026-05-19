import { View, Text, Image, StyleSheet } from "react-native";

import {
    DrawerContentScrollView,
    DrawerItemList,
} from "@react-navigation/drawer";

export default function CustomDrawer(props) {
    return (
        <DrawerContentScrollView {...props}>
            <View style={styles.profile}>
                <Image
                    source={require("../../assets/avatar.jpg")}
                    style={styles.avatar}
                />

                <Text style={styles.name}>Артем Милостивий</Text>
                <Text style={styles.group}>ІПЗ 24-3</Text>
            </View>

            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
}

const styles = StyleSheet.create({
    profile: {
        alignItems: "center",
        paddingVertical: 25,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
        marginBottom: 10,
    },

    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        marginBottom: 10,
    },

    name: {
        fontSize: 18,
        fontWeight: "bold",
    },

    group: {
        fontSize: 15,
        color: "gray",
        marginTop: 4,
    },
});