import ThemedView from '@/presentation/shared/ThemedView';
import { useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import FadeInImage from '@/presentation/images/FadeInImage';

const InfiniteScrollScreen = () => {
  const [numbers, setNumbers] = useState([...Array(20).keys()]);

  const loadMore = () => {
    setNumbers((prev) => [...prev, ...Array(20).keys()].map((_, i) => i));
  };

  return (
    <ThemedView>
      <FlatList
        data={numbers}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => <ListItem item={item} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => (
          <View style={{ height: 150, justifyContent: 'center' }}>
            <ActivityIndicator />
          </View>
        )}
      />
    </ThemedView>
  );
};
export default InfiniteScrollScreen;

interface ListItemProps {
  item: number;
}

const ListItem = ({ item }: ListItemProps) => (
  <FadeInImage url={`https://picsum.photos/id/${item}/200/300`} style={{ width: '100%', height: 300 }} />
);