import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Student Profile</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>Lyrics Bautista</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Age:</Text>
          <Text style={styles.value}>20</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Course/Year/Section:</Text>
          <Text style={styles.value}>BSCS 3-5</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>About Me:</Text>
          <Text style={styles.value}>
            I am a 3rd-year Bachelor of Science in Computer Science student at Cavite State University (CvSU). Passionate about software development and mobile technologies, I enjoy building practical cross-platform applications and continuously expanding my programming skills.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Achievements:</Text>
          <Text style={styles.listItem}>- Dean's Lister (2025, 2026)</Text>
          <Text style={styles.listItem}>- Campus DevCon Participant (2025)</Text>
          <Text style={styles.listItem}>- AWS Learning Club Study Bundle Winner (2024)</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Skills:</Text>
          <Text style={styles.listItem}>- JavaScript (JS)</Text>
          <Text style={styles.listItem}>- React Native</Text>
          <Text style={styles.listItem}>- Web Development</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2D3748',
    textAlign: 'center',
    marginBottom: 24,
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 20,
  },
  listItem: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 20,
    paddingLeft: 4,
  },
});