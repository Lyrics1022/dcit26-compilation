import React, { useState } from 'react';
import { StyleSheet, View, Button } from 'react-native';
import SampleModal from './components/SampleModal';

export default function App() {
  const [isModalVisible, setIsModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Button
        color="#2196F3"
        title="CLICK ME"
        onPress={() => setIsModalVisible(true)}
      />

      <SampleModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});