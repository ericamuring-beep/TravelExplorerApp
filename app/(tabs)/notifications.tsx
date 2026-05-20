import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const favoritesList = [
  {
    id: '1',
    title: 'Saved Destination Added',
    message: 'Paris has been added to your favorite destinations.',
    time: '2 hours ago',
  },
  {
    id: '2',
    title: 'Price Alert',
    message: 'A price drop was detected for Tokyo flights next month.',
    time: '1 day ago',
  },
  {
    id: '3',
    title: 'Travel Tip',
    message: 'Pack a reusable water bottle for your next coastal adventure.',
    time: '2 days ago',
  },
  {
    id: '4',
    title: 'Inspiration Added',
    message: 'New travel inspiration for Santorini has been saved.',
    time: '3 days ago',
  },
];

export default function FavoritesScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={favoritesList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.notificationItem}>
            <View style={styles.notificationDot} />
            <View style={styles.notificationContent}>
              <Text style={styles.notificationTitle}>{item.title}</Text>
              <Text style={styles.notificationMessage}>{item.message}</Text>
              <Text style={styles.notificationTime}>{item.time}</Text>
            </View>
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
  },
  notificationItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  notificationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0A84FF',
    marginTop: 6,
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
});
