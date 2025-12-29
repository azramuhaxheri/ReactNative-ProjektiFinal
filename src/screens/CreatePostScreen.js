import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { PostsContext } from '../context/PostsContext';

export default function CreatePostScreen() {
  const { addPost } = useContext(PostsContext);
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState('');

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const submitPost = () => {
    if (!image) return Alert.alert('Select an image first!');
    addPost('john_doe', 'https://i.pravatar.cc/100?img=1', image, caption);
    setImage(null);
    setCaption('');
    Alert.alert('Post created!');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.appName}>Post It</Text>
        <TouchableOpacity style={styles.postBtn} onPress={submitPost}>
          <Text style={styles.postBtnText}>Post</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
        {image ? <Image source={{ uri: image }} style={styles.imagePreview} /> : (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={60} color="#888" />
            <Text style={styles.placeholderText}>Tap to select image</Text>
          </View>
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Write a caption..."
        placeholderTextColor="#999"
        value={caption}
        onChangeText={setCaption}
        multiline
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F0F2F5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff', borderBottomWidth: 0.5, borderBottomColor: '#ccc' },
  appName: { fontSize: 24, fontWeight: 'bold', color: '#222' },
  postBtn: { backgroundColor: '#FF8501', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 6 },
  postBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  imageContainer: { margin: 16, backgroundColor: '#fff', borderRadius: 12, height: 300, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  imagePreview: { width: '100%', height: '100%' },
  placeholder: { justifyContent: 'center', alignItems: 'center' },
  placeholderText: { marginTop: 8, fontSize: 16, color: '#888' },
  input: { backgroundColor: '#fff', marginHorizontal: 16, marginTop: 16, borderRadius: 12, padding: 12, fontSize: 16, color: '#222', height: 100, textAlignVertical: 'top', shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 6, elevation: 1 },
});
