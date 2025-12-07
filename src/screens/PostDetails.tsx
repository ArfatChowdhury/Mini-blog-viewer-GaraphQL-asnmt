import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Button, ScrollView } from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { useQuery } from '@apollo/client';
import { GET_POST } from '../apollo/queries';
import { useTheme } from '../context/ThemeContext';
import { useReactiveVar } from '@apollo/client';
import { favoritePostsVar } from '../apollo/client';

type PostDetailsRouteProp = RouteProp<RootStackParamList, 'PostDetails'>;

const PostDetails = () => {
    const route = useRoute<PostDetailsRouteProp>();
    const { postId } = route.params;
    const { colors, theme } = useTheme();
    const navigation = useNavigation();

    const { loading, error, data } = useQuery(GET_POST, {
        variables: { id: postId },
    });

    const favoritePosts = useReactiveVar(favoritePostsVar);
    const isFavorite = favoritePosts.some(p => p.id === postId);

    const toggleFavorite = () => {
        if (!data?.post) return;

        if (isFavorite) {
            favoritePostsVar(favoritePosts.filter(p => p.id !== postId));
        } else {
            favoritePostsVar([...favoritePosts, data.post]);
        }
    };

    if (loading) {
        return (
            <View style={[styles.center, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (error) {
        return (
            <View style={[styles.center, { backgroundColor: colors.background }]}>
                <Text style={{ color: colors.text }}>Error: {error.message}</Text>
            </View>
        );
    }

    if (!data?.post) {
        return (
            <View style={[styles.center, { backgroundColor: colors.background }]}>
                <Text style={{ color: colors.text }}>Post not found</Text>
            </View>
        );
    }

    const { post } = data;

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.title, { color: colors.text }]}>{post.title}</Text>
            <Text style={[styles.body, { color: colors.text }]}>{post.body}</Text>

            <View style={styles.actionContainer}>
                <Button
                    title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                    onPress={toggleFavorite}
                    color={colors.primary}
                />
            </View>

            <View style={styles.fakeMutation}>
                <Button
                    title="Like Post (Mutation Demo)"
                    onPress={() => alert('Liked! (Optimistic UI would go here)')}
                    color={theme === 'dark' ? '#ff4081' : '#e91e63'}
                />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 16,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    body: {
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 24,
    },
    actionContainer: {
        marginBottom: 16,
    },
    fakeMutation: {
        marginTop: 20,
    }
});

export default PostDetails;
