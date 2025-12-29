import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PostCard({ post }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: 'https://i.pravatar.cc/40' }} style={styles.avatar} />
        <Text style={styles.username}>demo_user</Text>
      </View>

      <Image source={{ uri: post.image }} style={styles.image} />

      <View style={styles.actions}>
        <Ionicons name="heart-outline" size={24} />
        <Ionicons name="chatbubble-outline" size={24} />
        <Ionicons name="paper-plane-outline" size={24} />
      </View>

      <Text style={styles.caption}>
        <Text style={styles.username}>demo_user </Text>
        {post.caption}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  username: {
    fontWeight: 'bold',
  },
  image: {
    width: '100%',
    height: 300,
  },
  actions: {
    flexDirection: 'row',
    padding: 10,
    gap: 15,
  },
  caption: {
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
});
