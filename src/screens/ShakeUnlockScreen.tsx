import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { accelerometer } from 'react-native-sensors';
// ✅ CORRECT:
import {
  calculateShakesNeeded,
  getDayName,
  getShakeExplanation,
  isFriday,
} from '../utils/phase2_shakeLogic';
/**
 * 📱 COMPOSANT: ÉCRAN DE DÉVERROUILLAGE PAR SECOUSSES
 * 
 * Détecte les secousses du téléphone via l'accéléromètre
 * et déverrouille l'app après N secousses
 * 
 * Props:
 * - onUnlock: callback quand déverrouillé avec succès
 */

interface ShakeUnlockScreenProps {
  onUnlock: () => void;
}

const ShakeUnlockScreen: React.FC<ShakeUnlockScreenProps> = ({ onUnlock }) => {
  const [shakesNeeded, setShakesNeeded] = useState(0);
  const [shakeCount, setShakeCount] = useState(0);
  const [isDetecting, setIsDetecting] = useState(false);
  const [dayName, setDayName] = useState('');
  const [isFridayToday, setIsFridayToday] = useState(false);

  // Animation pour le feedback visuel
  const shakeAnimation = new Animated.Value(0);

  /**
   * INITIALISATION
   * - Récupérer le jour actuel
   * - Calculer les secousses nécessaires
   * - Si vendredi → déverrouiller directement
   */
  useEffect(() => {
    const today = getDayName();
    setDayName(today);

    const isFridayCheck = isFriday();
    setIsFridayToday(isFridayCheck);

    const shakes = calculateShakesNeeded();
    setShakesNeeded(shakes);

    // Si c'est vendredi, déverrouiller automatiquement
    if (isFridayCheck) {
      setTimeout(() => {
        Alert.alert(
          '🎉 Vendredi!',
          'Accès direct sans authentification!',
          [{ text: 'OK', onPress: onUnlock }]
        );
      }, 500);
    }
  }, [onUnlock]);

  /**
   * DÉMARRER LA DÉTECTION DE SECOUSSES
   * 
   * Utilise l'accéléromètre pour détecter les mouvements
   * Magnitude = √(x² + y² + z²)
   * Seuil = 15 (shake suffisamment fort)
   */
  const startShakeDetection = () => {
    setIsDetecting(true);
    setShakeCount(0);

    let lastShakeTime = 0;
    const SHAKE_DEBOUNCE = 400; // Ignorer les secousses < 400ms

    const subscription = accelerometer.subscribe(
      ({ x, y, z }) => {
        // Calculer la magnitude du vecteur d'accélération
        const magnitude = Math.sqrt(x * x + y * y + z * z);

        // Seuil de détection = 15
        if (magnitude > 15) {
          const now = Date.now();

          // Debounce: ignorer les secousses trop proches
          if (now - lastShakeTime > SHAKE_DEBOUNCE) {
            lastShakeTime = now;

            setShakeCount((prevCount) => {
              const newCount = prevCount + 1;

              // Animation feedback
              Animated.sequence([
                Animated.timing(shakeAnimation, {
                  toValue: 1,
                  duration: 100,
                  useNativeDriver: false,
                }),
                Animated.timing(shakeAnimation, {
                  toValue: 0,
                  duration: 100,
                  useNativeDriver: false,
                }),
              ]).start();

              // Vérifier si objectif atteint
              if (newCount >= shakesNeeded) {
                setIsDetecting(false);
                subscription.unsubscribe();

                // Succès!
                Alert.alert(
                  '✅ Succès!',
                  `Tu as secoué ${newCount} fois!\nDéverrouillage accordé.`,
                  [{ text: 'OK', onPress: onUnlock }]
                );
              }

              return newCount;
            });
          }
        }
      },
      { interval: 100 } // Vérifier chaque 100ms
    );

    // Timeout après 30 secondes
    const timeout = setTimeout(() => {
      if (isDetecting) {
        setIsDetecting(false);
        subscription.unsubscribe();
        Alert.alert(
          '⏱️ Timeout',
          'Délai dépassé. Veuillez réessayer.',
          [{ text: 'Réessayer', onPress: () => startShakeDetection() }]
        );
      }
    }, 30000);

    return () => {
      clearTimeout(timeout);
      subscription.unsubscribe();
    };
  };

  /**
   * ANNULER LA DÉTECTION
   */
  const cancelDetection = () => {
    setIsDetecting(false);
    setShakeCount(0);
    Alert.alert('Annulé', 'Détection de secousses annulée');
  };

  /**
   * RENDU
   */
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* EN-TÊTE */}
        <View style={styles.header}>
          <Text style={styles.icon}>📱</Text>
          <Text style={styles.title}>Déverrouillage par Secousses</Text>
          <Text style={styles.dayText}>{dayName}</Text>
        </View>

        {/* AFFICHAGE VENDREDI */}
        {isFridayToday && (
          <View style={styles.fridayBanner}>
            <Text style={styles.fridayText}>🎉 C'est Vendredi!</Text>
            <Text style={styles.fridaySubtext}>Accès direct sans restrictions</Text>
          </View>
        )}

        {/* EXPLICATION DE LA LOGIQUE */}
        {!isFridayToday && (
          <View style={styles.explanationBox}>
            <Text style={styles.explanationLabel}>Calcul du jour:</Text>
            <Text style={styles.explanationText}>
              {getShakeExplanation()}
            </Text>
          </View>
        )}

        {/* AFFICHAGE NOMBRE DE SECOUSSES */}
        {!isFridayToday && (
          <View style={styles.shakesInfoBox}>
            <Text style={styles.shakesLabel}>Secousses Requises:</Text>
            <Text style={styles.shakesNumber}>{shakesNeeded}</Text>
            <Text style={styles.shakesHint}>
              Secoue ton téléphone {shakesNeeded} fois
            </Text>
          </View>
        )}

        {/* MODE INACTIF - BOUTON START */}
        {!isDetecting && !isFridayToday && (
          <TouchableOpacity
            style={styles.startButton}
            onPress={startShakeDetection}
          >
            <Text style={styles.buttonIcon}>▶️</Text>
            <Text style={styles.buttonText}>Démarrer la Détection</Text>
          </TouchableOpacity>
        )}

        {/* MODE DÉTECTION ACTIVE */}
        {isDetecting && (
          <View style={styles.detectionMode}>
            <Text style={styles.detectingText}>🔄 Détection en cours...</Text>

            {/* BARRE DE PROGRÈS */}
            <View style={styles.progressContainer}>
              {Array.from({ length: shakesNeeded }).map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.progressDot,
                    {
                      backgroundColor:
                        index < shakeCount ? '#4CAF50' : '#ddd',
                    },
                  ]}
                />
              ))}
            </View>

            {/* COMPTEUR */}
            <Text style={styles.counterText}>
              {shakeCount} / {shakesNeeded}
            </Text>

            {/* BOUTON ANNULER */}
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={cancelDetection}
            >
              <Text style={styles.cancelButtonText}>Annuler</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* INSTRUCTIONS */}
        <View style={styles.instructionsBox}>
          <Text style={styles.instructionsTitle}>💡 Instructions:</Text>
          <Text style={styles.instructionText}>
            1. Appuie sur "Démarrer la Détection"
          </Text>
          <Text style={styles.instructionText}>
            2. Secoue ton téléphone {shakesNeeded} fois
          </Text>
          <Text style={styles.instructionText}>
            3. Attends la confirmation
          </Text>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Logique: (jour_semaine)² mod 5
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },

  // EN-TÊTE
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  icon: {
    fontSize: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 5,
  },
  dayText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },

  // BANNIÈRE VENDREDI
  fridayBanner: {
    backgroundColor: '#FFC107',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  fridayText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
  },
  fridaySubtext: {
    fontSize: 13,
    color: '#555',
    textAlign: 'center',
    marginTop: 5,
  },

  // EXPLICATION
  explanationBox: {
    backgroundColor: '#E3F2FD',
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  explanationLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 5,
  },
  explanationText: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: '600',
  },

  // INFO SECOUSSES
  shakesInfoBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 2,
  },
  shakesLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  shakesNumber: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FF6B6B',
    marginBottom: 8,
  },
  shakesHint: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
  },

  // BOUTON START
  startButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  buttonIcon: {
    fontSize: 24,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },

  // MODE DÉTECTION
  detectionMode: {
    backgroundColor: '#FFF3E0',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FF9800',
  },
  detectingText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF6B6B',
    textAlign: 'center',
    marginBottom: 20,
  },

  // BARRE DE PROGRÈS
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 15,
  },
  progressDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#ddd',
  },

  // COMPTEUR
  counterText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },

  // BOUTON ANNULER
  cancelButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },

  // INSTRUCTIONS
  instructionsBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  instructionText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
    lineHeight: 18,
  },

  // FOOTER
  footer: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default ShakeUnlockScreen;
