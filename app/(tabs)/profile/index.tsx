import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('@/assets/images/profile-avatar.svg')}
          style={styles.avatar}
          contentFit="contain"
        />
        <Text style={styles.userName}>Student User</Text>
        <Text style={styles.userEmail}>student@learningapp.com</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Travel Stats</Text>
        <View style={styles.infoItem}>
          <Text style={styles.label}>Member Since:</Text>
          <Text style={styles.value}>January 2024</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.label}>Trips Taken:</Text>
          <Text style={styles.value}>4</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.label}>Favorite Destinations:</Text>
          <Text style={styles.value}>2</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <TouchableOpacity style={styles.settingItem}>
          <MaterialIcons name="edit" size={20} color="#007AFF" style={styles.settingIcon} />
          <Text style={styles.settingItemText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <MaterialIcons name="lock" size={20} color="#007AFF" style={styles.settingIcon} />
          <Text style={styles.settingItemText}>Change Password</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <MaterialIcons name="notifications" size={20} color="#007AFF" style={styles.settingIcon} />
          <Text style={styles.settingItemText}>Notification Settings</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Link href="/(tabs)/profile/about" asChild>
          <TouchableOpacity style={styles.button} activeOpacity={0.8} accessibilityRole="button">
            <Text style={styles.buttonText}>About This App →</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={[styles.button, styles.logoutButton]} activeOpacity={0.8} accessibilityRole="button">
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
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
    paddingHorizontal: 16,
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingIcon: {
    marginRight: 12,
  },
  settingItemText: {
    fontSize: 16,
    color: '#007AFF',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#FF3B30',
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
