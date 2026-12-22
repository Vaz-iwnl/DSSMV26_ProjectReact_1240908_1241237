import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Vibration } from 'react-native';
import RNShake from 'react-native-shake';
import BottomBar from '../components/BottomBar';
import { COLORS } from '../theme/colors';

const DESAFIOS = [
  '20 Flexões',
  '30 Agachamentos',
  '1 Minuto de Prancha',
  '25 Jumping Jacks',
  '15 Burpees',
  '20 Abdominais',
  '30 Segundos de Skipping no lugar',
  '15 Lunges (cada perna)',
];

const SurpresaScreen = () => {
  const [desafio, setDesafio] = useState(null);

  const sortearDesafio = useCallback(() => {
    const indice = Math.floor(Math.random() * DESAFIOS.length);
    setDesafio(DESAFIOS[indice]);
    Vibration.vibrate(200);
  }, []);

  useEffect(() => {
    // Ativa o sensor de shake quando o ecrã abre
    const subscription = RNShake.addListener(() => {
      sortearDesafio();
    });

    // Remove o listener quando sais do ecrã (evita fugas de memória)
    return () => {
      subscription.remove();
    };
  }, [sortearDesafio]);

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>Desafio Surpresa</Text>

        <Text style={styles.icon}>📲</Text>

        <Text style={styles.subtitle}>
          Abana o telemóvel para sortear o teu próximo exercício rápido
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardText}>
            {desafio ? desafio : 'Abana o telemóvel para sortear...'}
          </Text>
        </View>
      </View>

      <BottomBar />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bgLight,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 20,
    textAlign: 'center',
  },
  icon: {
    fontSize: 56,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 15,
    color: '#444',
    textAlign: 'center',
    marginBottom: 28,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  cardText: {
    fontSize: 20,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: COLORS.redPrimary,
    textAlign: 'center',
  },
});

export default SurpresaScreen;
