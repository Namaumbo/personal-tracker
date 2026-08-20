import { Image } from 'expo-image';
import { Button, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
  <View>
    <Text style={{fontSize: 20, fontWeight: 'bold', color: 'white'}}>Login</Text>
    <TextInput
      style={{fontSize: 20, fontWeight: 'bold', color: 'black'}}
      placeholder="Email"
      placeholderTextColor="gray"
    />
    <TextInput
      style={{fontSize: 20, fontWeight: 'bold', color: 'black'}}
      placeholder="Password"
      placeholderTextColor="gray"
    />
    <Pressable  
      style={{backgroundColor: 'blue', padding: 10, borderRadius: 5}}
      onPress={() => {}}
    >
      <Text style={{color: 'white', fontSize: 20, fontWeight: 'bold'}}>Login</Text>
    </Pressable>
  </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
