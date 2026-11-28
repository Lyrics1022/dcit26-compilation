import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProductScreen({ route }) {
  const { title, rating, description, key } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{rating}/5</Text>
      <Text style={styles.text}>{description}</Text>
      <Text style={styles.keyText}>Key: {key}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  text: {
    fontSize: 15,
    color: '#333',
    marginBottom: 4,
  },
  keyText: {
    fontSize: 13,
    color: '#666',
    marginTop: 6,
  },
});