import React, { useEffect } from 'react';
import { View, FlatList, ActivityIndicator, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { useQuery } from '@apollo/client';
import { GET_POSTS } from '../apollo/queries';
import PostCard from '../components/PostCard';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';

const LIMIT = 10;

const PostList = () => {
    const navigation = useNavigation();
    const { colors, toggleTheme, theme } = useTheme();
    const { loading, error, data, fetchMore, refetch } = useQuery(GET_POSTS, {
        variables: { page: 1, limit: LIMIT },
        notifyOnNetworkStatusChange: true,
    });

    const loadMore = () => {
        if (!data?.posts?.meta?.totalCount || loading) return;
        const currentLength = data.posts.data.length;
        if (currentLength >= data.posts.meta.totalCount) return;

        const nextPage = Math.ceil(currentLength / LIMIT) + 1;

        fetchMore({
            variables: {
                page: nextPage,
                limit: LIMIT,
            },
        });
    };

    if (error) {
        return (
            <View style={[styles.center, { backgroundColor: colors.background }]}>
                <Text style={{ color: colors.text }}>Error: {error.message}</Text>
                <Button title="Retry" onPress={() => refetch()} />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Mini Blog</Text>
                <Button title={`Theme: ${theme}`} onPress={toggleTheme} />
            </View>
            <View>
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Favorites')}>
                    <Text style={{ color: 'white' }}>Favorites Blogs</Text>
                </TouchableOpacity>
            </View>
            {loading && !data?.posts?.data?.length ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            ) : (
                <FlatList
                    data={data?.posts?.data || []}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <PostCard post={item} />}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    contentContainerStyle={styles.list}
                    ListFooterComponent={loading ? <ActivityIndicator color={colors.primary} /> : null}
                    ListEmptyComponent={
                        !loading ? <Text style={{ color: colors.text, textAlign: 'center' }}>No posts found</Text> : null
                    }
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: '10%'
    },
    list: {
        padding: 16,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    button: {
        padding: 10,
        backgroundColor: '#007AFF',
        borderRadius: 5,
        alignItems: 'center',
    }
});

export default PostList;
