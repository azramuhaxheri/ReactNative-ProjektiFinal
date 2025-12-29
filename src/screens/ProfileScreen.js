import React from 'react';
import { View, Text, StyleSheet, Image, FlatList, Dimensions, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { posts } from '../data/posts';

const screenWidth = Dimensions.get('window').width;

export default function ProfileScreen() {
  const userPosts = posts.filter(p => p.user === 'john_doe'); // Filter user posts

  const user = {
    username: 'john_doe',
    avatar: 'https://i.pravatar.cc/100?img=1',
    bio: 'Traveler ✈️ | Photographer 📸 | Food Lover 🍕',
    followers: 1200,
    following: 180,
    posts: userPosts.map(p => p.image),
  };

  const renderPost = ({ item }) => (
    <Image source={{ uri: item }} style={styles.postImage} />
  );

  const stories = Array.from({ length: 5 }, (_, i) => ({
    id: i.toString(),
    avatar: `https://i.pravatar.cc/60?img=${i + 10}`,
  }));

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView>
        <View style={styles.header}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.username}>{user.username}</Text>
          <Text style={styles.bio}>{user.bio}</Text>
          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{user.posts.length}</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{user.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{user.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>

          {/* Story Highlights */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesContainer}>
            {stories.map(story => (
              <View key={story.id} style={styles.story}>
                <Image source={{ uri: story.avatar }} style={styles.storyAvatar} />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Posts Grid */}
        <FlatList
          data={user.posts}
          renderItem={renderPost}
          keyExtractor={(item, index) => index.toString()}
          numColumns={3}
          contentContainerStyle={styles.grid}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F0F2F5' },
  header: { alignItems: 'center', padding: 16, backgroundColor: '#fff', marginBottom: 10 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  username: { fontSize: 22, fontWeight: 'bold', color: '#222' },
  bio: { fontSize: 14, color: '#555', textAlign: 'center', marginVertical: 6 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: 12 },
  stat: { alignItems: 'center' },
  statNumber: { fontWeight: 'bold', fontSize: 16 },
  statLabel: { fontSize: 12, color: '#555' },
  storiesContainer: { flexDirection: 'row', marginTop: 16, paddingBottom: 8 },
  story: { marginRight: 14, alignItems: 'center' },
  storyAvatar: { width: 60, height: 60, borderRadius: 30, borderWidth: 2, borderColor: '#FF8501' },
  grid: { padding: 1 },
  postImage: {
    width: screenWidth / 3 - 2,
    height: screenWidth / 3 - 2,
    margin: 1,
    borderRadius: 6,
  },
});
