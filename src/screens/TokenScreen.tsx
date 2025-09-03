import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { useAuthStore } from '../state/authStore';

export default function TokenScreen() {
  const token = useAuthStore((s) => s.token);
  const setToken = useAuthStore((s) => s.setToken);
  const [saving, setSaving] = useState(false);

  const writeDummy = async () => {
    setSaving(true);
    try {
      const dummy = 'dummy-token-12345';
      await SecureStore.setItemAsync('auth_token', dummy, {
        keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
      });
      setToken(dummy);
    } catch (e) {
      console.warn('Failed to save token', e);
    } finally {
      setSaving(false);
    }
  };

  const clearToken = async () => {
    setSaving(true);
    try {
      await SecureStore.deleteItemAsync('auth_token');
      setToken(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <Text style={{ fontSize: 16 }}>Secure Token: {token ?? '— none —'}</Text>
      <Button
        title={saving ? 'Working...' : 'Save Dummy Token'}
        onPress={writeDummy}
        disabled={saving}
      />
      <Button
        title={saving ? 'Working...' : 'Clear Token'}
        onPress={clearToken}
        disabled={saving}
      />
    </View>
  );
}
