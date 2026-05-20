import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.bannerContainer}>
        <Image
          source={require('@/assets/images/banner.svg')}
          style={styles.bannerImage}
          contentFit="cover"
        />
      </View>

      <View style={styles.container}>
        <Text style={styles.title}>Home</Text>
        <Text style={styles.subtitle}>Plan your next adventure with Travel Explorer</Text>

        <View style={styles.navigationSection}>
        <Link href="/(tabs)/courses" asChild>
          <TouchableOpacity style={styles.button} activeOpacity={0.8} accessibilityRole="button">
            <Text style={styles.buttonText}>Explore Destinations</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/(tabs)/notifications" asChild>
          <TouchableOpacity style={styles.button} activeOpacity={0.8} accessibilityRole="button">
            <Text style={styles.buttonText}>View Favorites</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/(tabs)/profile" asChild>
          <TouchableOpacity style={styles.button} activeOpacity={0.8} accessibilityRole="button">
            <Text style={styles.buttonText}>View Profile</Text>
          </TouchableOpacity>
        </Link>
      </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  bannerContainer: {
    width: '100%',
    height: 200,
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 32,
    textAlign: 'center',
  },
  navigationSection: {
    width: '100%',
    gap: 12,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
