import { useState } from "react";

import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Image,
    TouchableOpacity,
} from "react-native";

import { newsData } from "../data/news";

export default function MainScreen({ navigation }) {

    const [news, setNews] = useState(newsData);

    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = () => {

        setRefreshing(true);

        setTimeout(() => {

            setNews([...newsData]);

            setRefreshing(false);

        }, 2000);
    };

    const loadMore = () => {

        const newItems = newsData.map((item, index) => ({
            ...item,
            id: (news.length + index + 1).toString(),
        }));

        setNews([...news, ...newItems]);
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() =>
                navigation.navigate("Details", {
                    item: item,
                })
            }
        >
            <Image
                source={{ uri: item.image }}
                style={styles.image}
            />

            <Text style={styles.title}>
                {item.title}
            </Text>

            <Text>
                {item.description}
            </Text>
        </TouchableOpacity>
    );

    return (
        <FlatList
            data={news}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}

            refreshing={refreshing}
            onRefresh={onRefresh}

            onEndReached={loadMore}
            onEndReachedThreshold={0.5}

            ListHeaderComponent={
                <Text style={styles.header}>
                    Latest News
                </Text>
            }

            ItemSeparatorComponent={() => (
                <View style={styles.separator} />
            )}

            ListFooterComponent={
                <Text style={styles.footer}>
                    End of News
                </Text>
            }

            initialNumToRender={2}
            maxToRenderPerBatch={2}
            windowSize={3}
        />
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 15,
        backgroundColor: "#fff",
        borderRadius: 10,
    },

    image: {
        width: "100%",
        height: 200,
        borderRadius: 10,
        marginBottom: 10,
    },

    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 5,
    },

    header: {
        fontSize: 24,
        fontWeight: "bold",
        margin: 15,
    },

    footer: {
        textAlign: "center",
        margin: 20,
        fontSize: 16,
    },

    separator: {
        height: 10,
    },
});