import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function CourseScreen() {
  const destinations = [
    { id: '1', title: 'Paris', location: 'France' },
    { id: '2', title: 'Tokyo', location: 'Japan' },
    { id: '3', title: 'New York', location: 'United States' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tourist Destinations</Text>
      <FlatList
        data={destinations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.courseItem}>
            <Text style={styles.courseTitle}>{item.title}</Text>
            <Text style={styles.courseLocation}>{item.location}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  courseItem: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '500',
  },
  courseLocation: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  courseItem: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '500',
  },
});
