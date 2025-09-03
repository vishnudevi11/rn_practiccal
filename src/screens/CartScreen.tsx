import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { useCartStore } from '../state/cartStore';

export default function CartScreen() {
  const { items, remove, clear, totalCount, totalPrice } = useCartStore();

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={{ padding: 16 }}>Cart is empty</Text>}
        renderItem={({ item }) => (
          <View style={{ padding: 16, borderBottomWidth: 1 }}>
            <Text style={{ fontWeight: '600' }}>
              {item.name} x {item.qty}
            </Text>
            <Text>₹ {(item.qty * item.price).toFixed(2)}</Text>
            <Button title="Remove" onPress={() => remove(item.id)} />
          </View>
        )}
      />
      <View style={{ padding: 16, borderTopWidth: 1 }}>
        <Text>Total Items: {totalCount()}</Text>
        <Text>Total Price: ₹ {totalPrice().toFixed(2)}</Text>
        <Button title="Clear Cart" onPress={clear} />
      </View>
    </View>
  );
}
