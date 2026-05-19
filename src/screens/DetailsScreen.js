import {
    View,
    Text,
    Image,
    StyleSheet,
} from "react-native";

export default function DetailsScreen({ route }) {

    const { item } = route.params;

    return (
        <View style={styles.container}>

            <Image
                source={{ uri: item.image }}
                style={styles.image}
            />

            <Text style={styles.title}>
                {item.title}
            </Text>

            <Text style={styles.description}>
                {item.description}
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 15,
    },

    image: {
        width: "100%",
        height: 250,
        borderRadius: 10,
        marginBottom: 15,
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
    },

    description: {
        fontSize: 16,
    },
});