import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ route }) {
  const { user } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerSection}>
        <Image
          source={{ uri: user.picture.large }}
          style={styles.avatar}
        />
        <Text style={styles.fullName}>
          {user.name.title} {user.name.first} {user.name.last}
        </Text>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="person" size={16} color="#888" />
          <Text style={styles.sectionTitle}>About</Text>
        </View>
        <Text style={styles.detailText}>Age: {user.dob.age}</Text>
        <Text style={styles.detailText}>Birthday: {user.dob.date}</Text>
        <Text style={styles.detailText}>Gender: {user.gender}</Text>
        <Text style={styles.detailText}>
          Address: {user.location.street.number} {user.location.street.name},{' '}
          {user.location.city}, {user.location.country}
        </Text>
      </View>

      {/* Contact Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="mail" size={16} color="#888" />
          <Text style={styles.sectionTitle}>Contact</Text>
        </View>
        <Text style={styles.detailText}>Email: {user.email}</Text>
        <Text style={styles.detailText}>Phone: {user.phone}</Text>
        <Text style={styles.detailText}>Cell: {user.cell}</Text>
      </View>

      {/* Account / Other Details Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="information-circle" size={16} color="#888" />
          <Text style={styles.sectionTitle}>Other Details</Text>
        </View>
        <Text style={styles.detailText}>Username: {user.login.username}</Text>
        <Text style={styles.detailText}>Nationality: {user.nat}</Text>
        <Text style={styles.detailText}>
          Registered: {user.registered.date} ({user.registered.age} yrs)
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  fullName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
  },
  section: {
    marginBottom: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 4,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 15,
    color: '#777',
    marginLeft: 6,
  },
  detailText: {
    fontSize: 13,
    color: '#222',
    marginBottom: 3,
    lineHeight: 18,
  },
});