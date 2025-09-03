import React, { useMemo, useCallback } from 'react';
import { View, Text, FlatList, ListRenderItemInfo, StyleSheet } from 'react-native';

const ITEM_HEIGHT = 56; // fixed height for getItemLayout optimization

type Row = { id: number; title: string };

// ✅ Memoized Row component to avoid unnecessary re-renders
const RowItem = React.memo(({ item }: { item: Row }) => (
  <View style={styles.row}>
    <Text style={styles.title}>{item.title}</Text>
  </View>
));

export default function LargeListScreen() {
  // ✅ Generate data only once
  const data = useMemo<Row[]>(
    () => Array.from({ length: 5000 }, (_, i) => ({ id: i + 1, title: `Item #${i + 1}` })),
    []
  );

  // ✅ Memoize key extractor
  const keyExtractor = useCallback((item: Row) => String(item.id), []);

  // ✅ Memoize renderItem
  const renderItem = useCallback(({ item }: ListRenderItemInfo<Row>) => <RowItem item={item} />, []);

  // ✅ Optimize scroll performance using getItemLayout
  const getItemLayout = useCallback(
    (_: ArrayLike<Row> | null | undefined, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    []
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemLayout={getItemLayout}
      maxToRenderPerBatch={10} 
      windowSize={10} 
      removeClippedSubviews 
      updateCellsBatchingPeriod={16} 
      onEndReachedThreshold={0.5}
      contentContainerStyle={{ paddingVertical: 8 }}
      showsVerticalScrollIndicator={false} 
    />
  );
}

const styles = StyleSheet.create({
  row: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  title: {
    fontSize: 16,
  },
});
