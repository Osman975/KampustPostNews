// components/HomeScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';

// TypeScript için API'den gelecek veri yapısı (Post interface)
interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

const HomeScreen = () => {
    const [posts, setPosts] = useState<Post[]>([]); 
    const [loading, setLoading] = useState(true); 

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then((data: Post[]) => {
                setPosts(data);
                setLoading(false);
                console.log("API'den çekilen post verileri:", data.slice(0, 5)); 
            })
            .catch(error => {
                console.error("Veri çekme hatası:", error);
                setLoading(false);
            });
    }, []); 

    const renderItem = ({ item }: { item: Post }) => (
        <View style={styles.postItem}>
            <Text style={styles.postTitle}>{item.title}</Text>
            <Text style={styles.postBody}>{item.body}</Text>
        </View>
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#2f80ed" />
                <Text style={{ marginTop: 10 }}>Yükleniyor...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={posts}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContainer}
                ListHeaderComponent={() => (
                    <Text style={styles.headerTitle}>KampusPost Gönderileri</Text>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContainer: {
        padding: 10,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 15,
        color: '#333',
    },
    postItem: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    postTitle: {
        fontSize: 16,
        fontWeight: '700', 
        marginBottom: 5,
        color: '#2f80ed',
    },
    postBody: {
        fontSize: 14,
        color: '#555',
    },
});

export default HomeScreen;