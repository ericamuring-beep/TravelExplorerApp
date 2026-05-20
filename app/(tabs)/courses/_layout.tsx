import { Stack } from 'expo-router';

export default function DestinationsLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Destinations',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: 'Destination Details',
          headerBackTitle: 'Back',
        }}
      />
    </Stack>
  );
}
