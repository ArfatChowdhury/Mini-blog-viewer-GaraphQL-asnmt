import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useReactiveVar } from '@apollo/client';
import { favoritePostsVar } from '../apollo/client';
import PostCard from '../components/PostCard';
import { useTheme } from '../context/ThemeContext';

const Favorites = () => {
    const { colors } = useTheme();
    const favoritePosts = useReactiveVar(favoritePostsVar);

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <FlatList
                data={favoritePosts}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <PostCard post={item} />}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.center}>
                        <Text style={{ color: colors.text }}>No favorites yet</Text>
                    </View>
                }
            />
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
        marginTop: 50,
    },
});

export default Favorites;
