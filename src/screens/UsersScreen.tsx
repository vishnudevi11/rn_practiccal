import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, Button } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

type User = { id: number; name: string; email: string };

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean | null>(null);
  const navigation = useNavigation<any>();

  const loadFromCache = useCallback(async () => {
    const json = await AsyncStorage.getItem('users_cache');
    if (json) setUsers(JSON.parse(json));
  }, []);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const state = await NetInfo.fetch();
      setIsOnline(state.isConnected);
      if (state.isConnected) {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const data: User[] = await res.json();
        setUsers(data);
        await AsyncStorage.setItem('users_cache', JSON.stringify(data));
      } else {
        await loadFromCache();
      }
    } catch (e) {
      console.warn('fetchUsers error', e);
      await loadFromCache();
    } finally {
      setLoading(false);
    }
  }, [loadFromCache]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={users}
        keyExtractor={(u) => String(u.id)}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchUsers} />}
        renderItem={({ item }) => (
          <View style={{ padding: 16, borderBottomWidth: 1 }}>
            <Text style={{ fontWeight: '600' }}>{item.name}</Text>
            <Text>{item.email}</Text>
            <Button
              title="Open Details"
              onPress={() => navigation.navigate('UserDetails', { id: item.id })}
            />
          </View>
        )}
        ListHeaderComponent={
          isOnline === false ? (
            <Text style={{ padding: 12, backgroundColor: '#ffe0e0' }}>
              Offline mode: showing cached data
            </Text>
          ) : null
        }
      />
    </View>
  );
}
