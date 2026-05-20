import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DestinationDetailsScreen() {
  const { id } = useLocalSearchParams();

  const destinationDetails: { [key: string]: { title: string; location: string; description: string; highlights: string[]; link: string } } = {
    '1': {
      title: 'Paris',
      location: 'France',
      description: 'Discover world-class museums, charming cafes, and iconic landmarks like the Eiffel Tower.',
      highlights: ['Eiffel Tower visit', 'Louvre Museum', 'Seine river cruise', 'Montmartre walking tour'],
      link: 'https://www.lonelyplanet.com/france/paris',
    },
    '2': {
      title: 'Tokyo',
      location: 'Japan',
      description: 'Experience neon-lit neighborhoods, historic temples, and vibrant culinary adventures.',
      highlights: ['Shibuya crossing', 'Senso-ji temple', 'Tsukiji market', 'Mount Fuji day trip'],
      link: 'https://www.lonelyplanet.com/japan/tokyo',
    },
    '3': {
      title: 'New York',
      location: 'United States',
      description: 'Enjoy Broadway shows, skyline views, and famous landmarks across the Big Apple.',
      highlights: ['Statue of Liberty', 'Central Park', 'Broadway theater', 'High Line walk'],
      link: 'https://www.lonelyplanet.com/usa/new-york-city',
    },
    '4': {
      title: 'Sydney',
      location: 'Australia',
      description: 'Relax on sunny beaches, explore the opera house, and enjoy coastal scenery.',
      highlights: ['Sydney Opera House', 'Bondi Beach', 'Harbour Bridge', 'Taronga Zoo'],
      link: 'https://www.lonelyplanet.com/australia/sydney',
    },
    '5': {
      title: 'Rome',
      location: 'Italy',
      description: 'Walk through ancient ruins, piazzas, and enjoy world-famous Italian cuisine.',
      highlights: ['Colosseum', 'Vatican City', 'Trevi Fountain', 'Roman cuisine tour'],
      link: 'https://www.lonelyplanet.com/italy/rome',
    },
    '6': {
      title: 'Cape Town',
      location: 'South Africa',
      description: 'Explore coastal landscapes, Table Mountain, and vibrant local culture.',
      highlights: ['Table Mountain', 'Victoria & Alfred Waterfront', 'Cape Point', 'Winelands tour'],
      link: 'https://www.lonelyplanet.com/south-africa/cape-town',
    },
    '7': {
      title: 'Rio de Janeiro',
      location: 'Brazil',
      description: 'Feel tropical energy, beaches, and colorful culture in Brazil.',
      highlights: ['Copacabana Beach', 'Christ the Redeemer', 'Sugarloaf Mountain', 'Samba nightlife'],
      link: 'https://www.lonelyplanet.com/brazil/rio-de-janeiro',
    },
    '8': {
      title: 'Santorini',
      location: 'Greece',
      description: 'Discover cliffside villages, stunning sunsets, and Aegean sea views.',
      highlights: ['Oia sunset', 'Fira caldera', 'Volcano boat tour', 'Greek cuisine'],
      link: 'https://www.lonelyplanet.com/greece/santorini',
    },
  };

  const destination = destinationDetails[id as string] || destinationDetails['1'];

  const handleExternalLink = async () => {
    try {
      const supported = await Linking.canOpenURL(destination.link);
      if (supported) {
        await Linking.openURL(destination.link);
      } else {
        Alert.alert('Error', 'Cannot open this link');
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to open link');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{destination.title}</Text>
        <Text style={styles.locationLabel}>Tourist Location</Text>
        <Text style={styles.locationText}>{destination.location}</Text>
        <Text style={styles.description}>{destination.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Destination Highlights</Text>
        {destination.highlights.map((highlight, index) => (
          <View key={index} style={styles.lessonItem}>
            <Text style={styles.lessonNumber}>{index + 1}</Text>
            <Text style={styles.lessonTitle}>{highlight}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.externalLinkButton} onPress={handleExternalLink}>
          <Text style={styles.externalLinkText}>View Travel Guide →</Text>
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
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  locationLabel: {
    marginTop: 8,
    fontSize: 13,
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  locationText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  lessonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  lessonNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0A84FF',
    width: 24,
    marginRight: 12,
  },
  lessonTitle: {
    fontSize: 16,
    flex: 1,
  },
  externalLinkButton: {
    backgroundColor: '#0A84FF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  externalLinkText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
