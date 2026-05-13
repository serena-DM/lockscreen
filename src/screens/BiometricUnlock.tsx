import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics();

interface BiometricUnlockProps {
  onUnlock: () => void;
  onBack: () => void;
}

const BiometricUnlock: React.FC<BiometricUnlockProps> = ({
  onUnlock,
  onBack,
}) => {
  const [sensorType, setSensorType] = useState<string | null>(null);

  useEffect(() => {
    checkBiometrics();
  }, []);

  const checkBiometrics = async () => {
    try {
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();

      if (available && biometryType === BiometryTypes.Fingerprint) {
        setSensorType('Empreinte Digitale');
      } else if (available && biometryType === BiometryTypes.FaceID) {
        setSensorType('FaceID');
      } else if (available && biometryType === BiometryTypes.Biometrics) {
        setSensorType('Biométrie');
      } else {
        setSensorType('Non disponible');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setSensorType('Erreur');
    }
  };

  const handleBiometricAuth = async () => {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: 'Authentification requise',
        cancelButtonText: 'Annuler',
      });

      if (success) {
        Alert.alert('✅ Succès', 'Déverrouillage réussi !', [
          { text: 'OK', onPress: onUnlock },
        ]);
      } else {
        Alert.alert('Échec', 'Authentification annulée');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Une erreur est survenue');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.lockBox}>
        <Text style={styles.icon}>👆</Text>
        <Text style={styles.title}>🔒 Empreinte Digitale</Text>
        <Text style={styles.subtitle}>Capteur: {sensorType}</Text>

        <TouchableOpacity
          style={[
            styles.button,
            sensorType === 'Non disponible' && styles.buttonDisabled,
          ]}
          onPress={handleBiometricAuth}
          disabled={sensorType === 'Non disponible'}
        >
          <Text style={styles.buttonText}>SCANNER EMPREINTE</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Retour</Text>
        </TouchableOpacity>

        {sensorType === 'Non disponible' && (
          <Text style={styles.warning}>
            Configurez une empreinte dans les paramètres.
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  lockBox: {
    padding: 30,
    backgroundColor: 'white',
    borderRadius: 15,
    elevation: 8,
    width: '85%',
    alignItems: 'center',
  },
  icon: {
    fontSize: 60,
    marginBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  warning: {
    marginTop: 15,
    color: 'red',
    fontSize: 12,
    textAlign: 'center',
  },
});

export default BiometricUnlock;