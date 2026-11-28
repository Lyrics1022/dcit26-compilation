import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([
    {
      title: 'Cellphone',
      rating: 5,
      description: '5G smartphone with 6.7-inch AMOLED display, 256GB storage, and 5000mAh fast-charging battery.',
      key: '1',
    },
    {
      title: 'Laptop',
      rating: 5,
      description: '15.6-inch Full HD laptop powered by an octa-core processor, 16GB RAM, and 512GB NVMe SSD.',
      key: '2',
    },
    {
      title: 'Headphones',
      rating: 4,
      description: 'Wireless over-ear headphones with active noise cancellation and up to 30 hours of battery life.',
      key: '3',
    },
  ]);

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Product', item)}
          >
            <Text style={styles.cardText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  card: {
    borderWidth: 1,
    borderColor: '#888',
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#f2f2f2',
  },
  cardText: {
    fontSize: 16,
    color: '#333',
  },
});