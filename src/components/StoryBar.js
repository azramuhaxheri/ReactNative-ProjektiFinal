import React from 'react';
import { View, ScrollView, Image, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function StoryBar() {
  const stories = Array.from({ length: 8 }, (_, i) => i + 1);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {stories.map(id => (
        <View key={id} style={styles.story}>
          <LinearGradient
            colors={['#FF8501', '#FF3B30']}
            style={styles.gradient}
          >
            <Image source={{ uri: `https://i.pravatar.cc/60?img=${id}` }} style={styles.image} />
          </LinearGradient>
          <Text style={styles.username}>User{id}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 10, paddingLeft: 10 },
  story: { alignItems: 'center', marginRight: 15 },
  gradient: { width: 65, height: 65, borderRadius: 32.5, justifyContent: 'center', alignItems: 'center' },
  image: { width: 58, height: 58, borderRadius: 29, borderWidth: 2, borderColor: '#fff' },
  username: { fontSize: 12, marginTop: 5 },
});
