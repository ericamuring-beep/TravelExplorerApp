import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.appName}>Travel Explorer</Text>
        <Text style={styles.version}>Version 1.0.0</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About This App</Text>
          <Text style={styles.text}>
            Travel Explorer is built to help travelers discover inspiring destinations, save
            favorite trips, and find curated travel recommendations for every journey.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          <Text style={styles.feature}>• Curated destination recommendations worldwide</Text>
          <Text style={styles.feature}>• Save favorite trips and get price alerts</Text>
          <Text style={styles.feature}>• Travel inspiration and destination highlights</Text>
          <Text style={styles.feature}>• Personalized user profile for travel planning</Text>
          <Text style={styles.feature}>• Smooth navigation between destinations and guides</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Technology Stack</Text>
          <Text style={styles.tech}>Built with React Native, Expo, and TypeScript</Text>
          <Text style={styles.tech}>Navigation: React Navigation with Stack and Tab Navigators</Text>
          <Text style={styles.tech}>Icons: Expo Vector Icons</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact & Support</Text>
          <Text style={styles.text}>Email: support@travelexplorerapp.com</Text>
          <Text style={styles.text}>Website: www.travelexplorerapp.com</Text>
          <Text style={styles.text}>Follow us on social media for travel updates</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Travel Explorer. All rights reserved.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  version: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#007AFF',
  },
  text: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
    marginBottom: 8,
  },
  feature: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    lineHeight: 20,
  },
  tech: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  footer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});
