import {
    View,
    Text,
    SectionList,
    StyleSheet,
} from "react-native";

const contacts = [
    {
        title: "A",
        data: ["Andriy", "Anton", "Artem"],
    },

    {
        title: "B",
        data: ["Bogdan", "Boris"],
    },

    {
        title: "C",
        data: ["Christina", "Catherine"],
    },
];

export default function ContactsScreen() {

    return (
        <SectionList

            sections={contacts}

            keyExtractor={(item, index) =>
                item + index
            }

            renderItem={({ item }) => (
                <View style={styles.item}>
                    <Text style={styles.name}>
                        {item}
                    </Text>
                </View>
            )}

            renderSectionHeader={({ section }) => (
                <Text style={styles.header}>
                    {section.title}
                </Text>
            )}

            ItemSeparatorComponent={() => (
                <View style={styles.separator} />
            )}

        />
    );
}

const styles = StyleSheet.create({

    item: {
        backgroundColor: "#fff",
        padding: 15,
    },

    name: {
        fontSize: 18,
    },

    header: {
        backgroundColor: "#ddd",
        padding: 10,
        fontSize: 22,
        fontWeight: "bold",
    },

    separator: {
        height: 1,
        backgroundColor: "#ccc",
    },

});