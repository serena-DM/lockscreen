import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import BiometricUnlock from './src/screens/BiometricUnlock.tsx';
import ShakeUnlockScreen from './src/screens/ShakeUnlockScreen.tsx';
import UnlockChoiceScreen from './src/screens/UnlockChoiceScreen.tsx';
type ScreenType = 'choice' | 'biometric' | 'shake' | 'home';

const App = () => {
  const [screen, setScreen] = useState<ScreenType>('choice');

  const handleUnlock = () => {
    setScreen('home');
  };

  const handleBack = () => {
    setScreen('choice');
  };

  const handleLogout = () => {
    setScreen('choice');
  };

  // Écran d'accueil (déverrouillé)
  if (screen === 'home') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.homeContent}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successText}>Déverrouillé avec Succès!</Text>
          <Text style={styles.successSubtext}>
            Bienvenue dans l'application!
          </Text>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutText}>Se Verrouiller</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Phase 1: Biométrie
  if (screen === 'biometric') {
    return (
      <BiometricUnlock onUnlock={handleUnlock} onBack={handleBack} />
    );
  }

  // Phase 2: Secousses
  if (screen === 'shake') {
    return <ShakeUnlockScreen onUnlock={handleUnlock} />;
  }

  // Écran de choix
  return (
    <UnlockChoiceScreen
      onShake={() => setScreen('shake')}
      onBiometric={() => setScreen('biometric')}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  homeContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successIcon: {
    fontSize: 70,
    marginBottom: 20,
  },
  successText: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  successSubtext: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  logoutButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default App;