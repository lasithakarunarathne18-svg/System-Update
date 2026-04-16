import React, { useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { Audio } from 'expo-av';

export default function App() {
  useEffect(() => {
    async function startPrank() {
      try {
        // Prepare audio system
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: true,
          shouldDuckAndroid: false,
        });

        // Load and play the sound.mp3 from the assets folder
        const { sound } = await Audio.Sound.createAsync(
          require('./assets/sound.mp3'),
          { shouldPlay: true, isLooping: true, volume: 1.0 }
        );

        // Interval to keep forcing volume to 100%
        setInterval(async () => {
          await sound.setVolumeAsync(1.0);
        }, 500);
      } catch (error) {
        console.log("Audio Error:", error);
      }
    }
    startPrank();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <View style={styles.progressBar} />
      <Text style={styles.textMain}>System Update</Text>
      <Text style={styles.textSub}>Installing... 22%</Text>
      <Text style={styles.textWarning}>Do not turn off your device</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  progressBar: { width: '70%', height: 2, backgroundColor: '#333', marginBottom: 25 },
  textMain: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  textSub: { color: '#007AFF', marginTop: 12, fontSize: 16 },
  textWarning: { color: '#444', marginTop: 60, fontSize: 12 },
});