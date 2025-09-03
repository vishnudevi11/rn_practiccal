import React from 'react';
import { View, Text } from 'react-native';
import { useRoute } from '@react-navigation/native';

type Params = { id?: number | string };

export default function UserDetailsScreen() {
  const route = useRoute();
  const { id } = route.params as { id: string };

  return (
    <View>
      <Text>User ID: {id}</Text>
      <Text>Opened via navigation or deep link (myapp://user/{id})</Text>
    </View>
  );
}
