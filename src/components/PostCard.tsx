import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useReactiveVar } from '@apollo/client';
import { favoritePostsVar } from '../apollo/client';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

interface Post {
    id: string;
    title: string;
    body: string;
}

interface PostCardProps {
    post: Post;
}

type NavigationProp = StackNavigationProp<RootStackParamList>;

const PostCard = ({ post }: PostCardProps) => {
    const { colors, theme } = useTheme();
    const favoritePosts = useReactiveVar(favoritePostsVar);
    const isFavorite = favoritePosts.some(p => p.id === post.id);
    const navigation = useNavigation<NavigationProp>();

    const toggleFavorite = () => {
        if (isFavorite) {
            favoritePostsVar(favoritePosts.filter(p => p.id !== post.id));
        } else {
            favoritePostsVar([...favoritePosts, post]);
        }
    };

    return (
        <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card }]}
            onPress={() => navigation.navigate('PostDetails', { postId: post.id })}
        >
            <Text style={[styles.title, { color: colors.text }]}>{post.title}</Text>
            <Text numberOfLines={2} style={[styles.body, { color: colors.text }]}>
                {post.body}
            </Text>
            <TouchableOpacity onPress={toggleFavorite} style={styles.favButton}>
                <Text style={{ color: colors.primary }}>
                    {isFavorite ? '★ Remove from Favorites' : '☆ Add to Favorites'}
                </Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        padding: 16,
        marginBottom: 12,
        borderRadius: 8,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    body: {
        fontSize: 14,
        marginBottom: 12,
    },
    favButton: {
        marginTop: 8,
    },
});

export default PostCard;
