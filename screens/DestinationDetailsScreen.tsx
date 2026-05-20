import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CourseDetailsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Destination Details</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Tourist Location</Text>
        <Text style={styles.text}>France</Text>

        <Text style={styles.sectionTitle}>Destination Description</Text>
        <Text style={styles.text}>Discover famous city landmarks, cuisine, and cultural experiences for your next trip.</Text>
        
        <Text style={styles.sectionTitle}>Top Attractions</Text>
        <Text style={styles.text}>• Iconic architecture</Text>
        <Text style={styles.text}>• World-class museums</Text>
        <Text style={styles.text}>• Scenic river views</Text>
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
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
});
