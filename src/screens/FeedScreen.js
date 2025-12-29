import React, { useContext } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { PostsContext } from '../context/PostsContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const screenWidth = Dimensions.get('window').width;

const highlightsData = [
  { id: '1', user: 'Alice', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: '2', user: 'Bob', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: '3', user: 'Charlie', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: '4', user: 'Diana', avatar: 'https://i.pravatar.cc/150?img=4' },
  { id: '5', user: 'Eva', avatar: 'https://i.pravatar.cc/150?img=5' },
];

export default function FeedScreen() {
  const { posts, toggleLike } = useContext(PostsContext);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Post It</Text>

      {/* Highlights */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.highlightsContainer}
      >
        {highlightsData.map((item) => (
          <View key={item.id} style={styles.highlight}>
            <LinearGradient
              colors={['#FF8501', '#FFB347']}
              style={styles.highlightBorder}
            >
              <Image source={{ uri: item.avatar }} style={styles.highlightAvatar} />
            </LinearGradient>
            <Text style={styles.highlightName}>{item.user}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Feed posts */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            <View style={styles.userRow}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <Text style={styles.username}>{item.user}</Text>
            </View>

            <Image source={{ uri: item.image }} style={styles.postImage} />

            <Text style={styles.caption}>{item.caption}</Text>

            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.likeButton} onPress={() => toggleLike(item.id)}>
                <Ionicons name={item.liked ? 'heart' : 'heart-outline'} size={24} color="#FF8501" />
                <Text style={styles.likes}>{item.likes}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const postSize = screenWidth / 3 - 12;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  header: { fontSize: 32, fontWeight: 'bold', color: '#FF8501', textAlign: 'center', marginVertical: 12 },

  highlightsContainer: { paddingHorizontal: 12, marginBottom: 10 },
  highlight: { alignItems: 'center', marginRight: 12 },
  highlightBorder: { width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center' },
  highlightAvatar: { width: 64, height: 64, borderRadius: 32, borderWidth: 2, borderColor: '#fff' },
  highlightName: { marginTop: 6, fontSize: 12, color: '#333' },

  postCard: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },

  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  username: { fontSize: 16, fontWeight: 'bold', color: '#333' },

  postImage: { width: screenWidth - 48, height: 220, borderRadius: 16, marginBottom: 10 },

  caption: { fontSize: 14, color: '#555', marginBottom: 10 },

  actionsRow: { flexDirection: 'row', alignItems: 'center' },
  likeButton: { flexDirection: 'row', alignItems: 'center' },
  likes: { marginLeft: 6, color: '#333', fontWeight: 'bold' },
});
