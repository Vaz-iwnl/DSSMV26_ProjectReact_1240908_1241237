import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import BottomBar from '../components/BottomBar';
import { COLORS } from '../theme/colors';

const DESAFIOS = [
  '20 Flexões!',
  '1 minuto de prancha!',
  '20 Agachamentos!',
  '30 Abdominais!',
];

const SurpresaScreen = () => {
  const [desafio, setDesafio] = useState('Clica abaixo para sortear...');

  const sortearDesafio = () => {
    let novo = DESAFIOS[Math.floor(Math.random() * DESAFIOS.length)];

    while (novo === desafio && DESAFIOS.length > 1) {
      novo = DESAFIOS[Math.floor(Math.random() * DESAFIOS.length)];
    }
    setDesafio(novo);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>Desafio Surpresa</Text>

        <Text style={styles.emoji}>📳</Text>

        <Text style={styles.instrucoes}>
          Sorteia o teu próximo exercício rápido
        </Text>

        <View style={styles.desafioCard}>
          <Text style={styles.desafioText}>{desafio}</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={sortearDesafio}>
          <Text style={styles.buttonText}>SORTEAR DESAFIO</Text>
        </TouchableOpacity>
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
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 20,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  instrucoes: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  desafioCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    elevation: 2,
    marginBottom: 28,
  },
  desafioText: {
    fontSize: 22,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: COLORS.redPrimary,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.redPrimary,
    height: 54,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SurpresaScreen;