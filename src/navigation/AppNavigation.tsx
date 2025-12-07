import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import PostList from '../screens/PostList';
import PostDetails from '../screens/PostDetails';
import Favorites from '../screens/Favorites';
import { RootStackParamList } from './types';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigation = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="PostList">
                <Stack.Screen name="PostList" component={PostList} options={{ title: 'Posts' }} />
                <Stack.Screen name="PostDetails" component={PostDetails} options={{ title: 'Post Details' }} />
                <Stack.Screen name="Favorites" component={Favorites} options={{ title: 'Favorites' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigation;
