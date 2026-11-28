import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, ScrollView } from 'react-native';

export default function App() {
  const [enteredText, setEnteredText] = useState('');
  const [items, setItems] = useState([]);

  const addItemHandler = () => {
    if (enteredText.trim() === '') return;
    setItems([...items, enteredText]);
    setEnteredText('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          value={enteredText}
          onChangeText={setEnteredText}
        />
        <Button title="ADD" onPress={addItemHandler} />
      </View>

      <ScrollView>
        {items.map((item, index) => (
          <View key={index} style={styles.listItem}>
            <Text>{item}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    padding: 8,
    marginRight: 10,
  },
  listItem: {
    backgroundColor: '#808080',
    padding: 12,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#000000',
  },
});