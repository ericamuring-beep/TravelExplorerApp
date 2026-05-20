import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('../assets/images/profile.jpg')}
          style={styles.avatar}
        />

        <Text style={styles.userName}>Travel Explorer</Text>
        <Text style={styles.userEmail}>traveler@email.com</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Traveler Information</Text>

        <View style={styles.infoItem}>
          <Text style={styles.label}>Member Since:</Text>
          <Text style={styles.value}>January 2024</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.label}>Places Visited:</Text>
          <Text style={styles.value}>8</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.label}>Favorite Destination:</Text>
          <Text style={styles.value}>Boracay</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Travel Settings</Text>

        <Text style={styles.settingItem}>Edit Profile</Text>
        <Text style={styles.settingItem}>Saved Destinations</Text>
        <Text style={styles.settingItem}>Travel Notifications</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },

  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  userEmail: {
    fontSize: 14,
    color: '#666',
  },

  section: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },

  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    color: '#666',
  },

  value: {
    fontSize: 14,
    fontWeight: '500',
  },

  settingItem: {
    fontSize: 14,
    paddingVertical: 12,
    color: '#007AFF',
  },
});