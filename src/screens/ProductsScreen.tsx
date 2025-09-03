import React, { useMemo } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { useCartStore, Product } from '../state/cartStore';

export default function ProductsScreen() {
  const add = useCartStore((s) => s.add);

  const products = useMemo<Product[]>(
    () =>
      Array.from({ length: 20 }).map((_, i) => ({
        id: String(i + 1),
        name: `Product ${i + 1}`,
        price: Number((Math.random() * 100 + 1).toFixed(2)),
      })),
    []
  );

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={{ padding: 16, borderBottomWidth: 1 }}>
          <Text style={{ fontWeight: '600' }}>{item.name}</Text>
          <Text>₹ {item.price.toFixed(2)}</Text>
          <Button title="Add to Cart" onPress={() => add(item)} />
        </View>
      )}
    />
  );
}
