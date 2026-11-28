import React from 'react';
import { StyleSheet, Text, View, Modal, Image, ScrollView, Button } from 'react-native';

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal animationType="slide" visible={visible}>
      <View style={styles.modalContainer}>
        <Image source={require('../assets/download.jpg')} style={styles.logo} />

        <ScrollView style={styles.scrollArea}>
          <Text style={styles.bodyText}>
            Valorant is a free-to-play first-person tactical hero shooter developed and published by Riot Games. Set in a near-future Earth, players assume the role of Agents, each equipped with unique abilities that complement traditional tactical gunplay.{'\n\n'}
            In the standard game mode, two teams of five compete as Attackers and Defenders over 25 rounds, with the first team to win 13 rounds claiming victory. Attackers carry a device called the Spike that must be planted and detonated on designated sites, while Defenders work to stop the plant or defuse the Spike in time.{'\n\n'}
            Success requires precise aim, economy management across rounds, map awareness, and coordinated utility usage among teammates. Players can choose from four distinct Agent roles—Duelists, Initiators, Controllers, and Sentinels—to balance offense, reconnaissance, area denial, and site defense.{'\n\n'}
            Beyond tactical matches, teams constantly adapt their strategies based on opponent tendencies, weapon loadouts, and ultimate ability readiness, making every round a mix of mechanical skill and strategic decision-making.
          </Text>
        </ScrollView>

        <View style={styles.buttonBox}>
          <Button color="#E53935" title="CLOSE" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 25,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  logo: {
    width: 110,
    height: 110,
    borderRadius: 16,
    marginBottom: 20,
  },
  scrollArea: {
    flex: 1,
    width: '100%',
    marginBottom: 20,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#222222',
    textAlign: 'justify',
  },
  buttonBox: {
    width: 100,
  },
});