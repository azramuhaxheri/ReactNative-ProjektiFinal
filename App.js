import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './src/navigation/TabNavigator';
import { PostsProvider } from './src/context/PostsContext';

export default function App() {
  return (
    <PostsProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </PostsProvider>
  );
}
