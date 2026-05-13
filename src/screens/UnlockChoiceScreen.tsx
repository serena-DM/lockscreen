import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

/**
 * 🔀 ÉCRAN DE CHOIX ENTRE LES DEUX MÉTHODES
 * 
 * Permet à l'utilisateur de choisir:
 * - Phase 1: Empreinte Digitale
 * - Phase 2: Secousses du Téléphone
 */

interface UnlockChoiceScreenProps {
  onBiometric: () => void;
  onShake: () => void;
}

const UnlockChoiceScreen: React.FC<UnlockChoiceScreenProps> = ({
  onBiometric,
  onShake,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* EN-TÊTE */}
        <View style={styles.header}>
          <Text style={styles.lockIcon}>🔒</Text>
          <Text style={styles.title}>Déverrouillage Sécurisé</Text>
          <Text style={styles.subtitle}>Choisir une méthode</Text>
        </View>

        {/* OPTION 1: BIOMÉTRIE */}
        <TouchableOpacity
          style={[styles.optionCard, styles.biometricCard]}
          onPress={onBiometric}
          activeOpacity={0.8}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>👆</Text>
            <View style={styles.phaseBadge}>
              <Text style={styles.phaseBadgeText}>Phase 1</Text>
            </View>
          </View>

          <Text style={styles.cardTitle}>Empreinte Digitale</Text>

          <View style={styles.cardFeatures}>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>Sécurisé & Rapide</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>Biométrie Native</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>Scan du Doigt</Text>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.cardAction}>Appuie pour déverrouiller →</Text>
          </View>
        </TouchableOpacity>

        {/* DIVIDER */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OU</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* OPTION 2: SECOUSSES */}
        <TouchableOpacity
          style={[styles.optionCard, styles.shakeCard]}
          onPress={onShake}
          activeOpacity={0.8}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>📱</Text>
            <View style={[styles.phaseBadge, styles.phaseBadgeShake]}>
              <Text style={styles.phaseBadgeText}>Phase 2</Text>
            </View>
          </View>

          <Text style={styles.cardTitle}>Secousses</Text>

          <View style={styles.cardFeatures}>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>Dynamique & Amusant</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>Basé sur le Jour</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>Accéléromètre</Text>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.cardAction}>Appuie pour déverrouiller →</Text>
          </View>
        </TouchableOpacity>

        {/* INFORMATIONS */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>ℹ️ Comment ça marche?</Text>
          <Text style={styles.infoText}>
            <Text style={styles.infoBold}>Empreinte:</Text> Scan ton doigt sur le capteur biométrique du téléphone.
          </Text>
          <Text style={styles.infoText}>
            <Text style={styles.infoBold}>Secousses:</Text> Secoue ton téléphone le nombre de fois indiqué. Le nombre change chaque jour selon la formule: (jour_semaine)² mod 5.
          </Text>
        </View>

        {/* SPÉCIAL VENDREDI */}
        <View style={styles.fridayBox}>
          <Text style={styles.fridayIcon}>🎉</Text>
          <Text style={styles.fridayText}>
            Chaque vendredi, l'accès direct est accordé sans authentification!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  // EN-TÊTE
  header: {
    alignItems: 'center',
    marginBottom: 35,
  },
  lockIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },

  // CARTES D'OPTIONS
  optionCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  biometricCard: {
    backgroundColor: '#2196F3',
  },
  shakeCard: {
    backgroundColor: '#FF6B6B',
  },

  // EN-TÊTE CARTE
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardIcon: {
    fontSize: 48,
  },
  phaseBadge: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  phaseBadgeShake: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  phaseBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
  },

  // TITRE CARTE
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
  },

  // FEATURES
  cardFeatures: {
    gap: 10,
    marginBottom: 16,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureIcon: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '700',
  },
  featureText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '500',
  },

  // FOOTER CARTE
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingTop: 12,
  },
  cardAction: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '600',
    opacity: 0.9,
  },

  // DIVIDER
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#ddd',
  },
  dividerText: {
    fontSize: 13,
    color: '#999',
    fontWeight: '600',
  },

  // INFO BOX
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
    marginBottom: 8,
  },
  infoBold: {
    fontWeight: '700',
    color: '#333',
  },

  // FRIDAY BOX
  fridayBox: {
    backgroundColor: '#FFC107',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  fridayIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  fridayText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default UnlockChoiceScreen;
