import React, { useEffect } from 'react';
import { NavigationContainer, DefaultTheme, LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as SecureStore from 'expo-secure-store';
import Ionicons from '@expo/vector-icons/Ionicons';

import LargeListScreen from './src/screens/LargeListScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import CartScreen from './src/screens/CartScreen';
import UsersScreen from './src/screens/UsersScreen';
import UserDetailsScreen from './src/screens/UserDetailsScreen';
import TokenScreen from './src/screens/TokenScreen';
import { useAuthStore } from './src/state/authStore';

type RootStackParamList = {
  Root: undefined;
  UserDetails: { id: string | number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator();

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['myapp://'],
  config: {
    screens: {
      Root: {
        screens: {
          UsersTab: {
            screens: {
              UserDetails: 'user/:id',
            },
          },
        },
      },
      UserDetails: 'user/:id',
    },
  },
};

// ✅ Icon mapping for each tab
const iconMap: Record<string, [string, string]> = {
  ListTab: ['list', 'list-outline'],
  ProductsTab: ['cube', 'cube-outline'],
  CartTab: ['cart', 'cart-outline'],
  UsersTab: ['people', 'people-outline'],
  TokenTab: ['key', 'key-outline'],
};

function RootTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const [activeIcon, inactiveIcon] = iconMap[route.name] || ['help', 'help-circle'];
          const iconName = focused ? activeIcon : inactiveIcon;
          return <Ionicons name={iconName as keyof typeof Ionicons.glyphMap} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tabs.Screen name="ListTab" component={LargeListScreen} options={{ title: 'Large List' }} />
      <Tabs.Screen name="ProductsTab" component={ProductsScreen} options={{ title: 'Products' }} />
      <Tabs.Screen name="CartTab" component={CartScreen} options={{ title: 'Cart' }} />
      <Tabs.Screen name="UsersTab" component={UsersScreen} options={{ title: 'Users' }} />
      <Tabs.Screen name="TokenTab" component={TokenScreen} options={{ title: 'Secure Token' }} />
    </Tabs.Navigator>
  );
}

export default function App() {
  const setToken = useAuthStore((s) => s.setToken);

  useEffect(() => {
    (async () => {
      try {
        const token = await SecureStore.getItemAsync('auth_token');
        if (token) setToken(token);
      } catch (e) {
        console.warn('Failed to load token', e);
      }
    })();
  }, [setToken]);

  return (
    <NavigationContainer linking={linking} theme={DefaultTheme}>
      <Stack.Navigator>
        <Stack.Screen name="Root" component={RootTabs} options={{ headerShown: false }} />
        <Stack.Screen name="UserDetails" component={UserDetailsScreen} options={{ title: 'User Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
