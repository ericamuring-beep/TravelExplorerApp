import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const destinationImages: { [key: string]: any } = {
  '1': require('@/assets/images/course-card.svg'),
  '2': require('@/assets/images/course-science.svg'),
  '3': require('@/assets/images/course-history.svg'),
  '4': require('@/assets/images/course-literature.svg'),
  '5': require('@/assets/images/course-art.svg'),
  '6': require('@/assets/images/course-technology.svg'),
  '7': require('@/assets/images/course-music.svg'),
  '8': require('@/assets/images/course-languages.svg'),
};

const destinations = [
  {
    id: '1',
    title: 'Paris',
    location: 'France',
    description: 'Discover the City of Light with art, cuisine, and riverside charm.',
    icon: 'location-on',
  },
  {
    id: '2',
    title: 'Tokyo',
    location: 'Japan',
    description: 'Experience modern Tokyo and historic temples in one unforgettable trip.',
    icon: 'temple-buddhist',
  },
  {
    id: '3',
    title: 'New York',
    location: 'United States',
    description: 'Enjoy Broadway, skyline views, and iconic landmarks across the city.',
    icon: 'apartment',
  },
  {
    id: '4',
    title: 'Sydney',
    location: 'Australia',
    description: 'Relax on beautiful beaches and explore the Sydney Opera House.',
    icon: 'beach-access',
  },
  {
    id: '5',
    title: 'Rome',
    location: 'Italy',
    description: 'Walk through ancient ruins, piazzas, and world-famous Italian cuisine.',
    icon: 'history-edu',
  },
  {
    id: '6',
    title: 'Cape Town',
    location: 'South Africa',
    description: 'Explore coastal scenery, mountains, and vibrant local culture.',
    icon: 'explore',
  },
  {
    id: '7',
    title: 'Rio de Janeiro',
    location: 'Brazil',
    description: 'Feel the rhythm of carnival, beaches, and tropical energy.',
    icon: 'flight',
  },
  {
    id: '8',
    title: 'Santorini',
    location: 'Greece',
    description: 'Discover cliffside villages, stunning sunsets, and Aegean sea views.',
    icon: 'sunny',
  },
];

export default function DestinationScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={destinations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link href={`/(tabs)/courses/${item.id}`} asChild>
            <TouchableOpacity style={styles.courseItem}>
              <Image
                source={destinationImages[item.id]}
                style={styles.courseImage}
                contentFit="cover"
              />
              <View style={styles.courseContent}>
                <View style={styles.titleRow}>
                  <MaterialIcons name={item.icon} size={20} color="#0A84FF" style={styles.titleIcon} />
                  <Text style={styles.courseTitle}>{item.title}</Text>
                </View>
                <Text style={styles.locationText}>{item.location}</Text>
                <Text style={styles.courseDescription}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          </Link>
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
  courseItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    alignItems: 'center',
  },
  courseImage: {
    width: 100,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  courseContent: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  courseDescription: {
    fontSize: 13,
    color: '#666',
  },
  locationText: {
    fontSize: 13,
    color: '#8E8E93',
    marginBottom: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleIcon: {
    marginRight: 8,
  },
});
