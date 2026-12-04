import React, { useContext } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AppContext from '../context/AppContext';
import { navigate } from '../context/Actions';
import BottomBar from '../components/BottomBar';
import { COLORS } from '../theme/colors';

const HomeScreen = () => {
  const { dispatch } = useContext(AppContext);

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>ISEPGYM</Text>

        {/* Card grande: calendário */}
        <TouchableOpacity
          style={styles.cardLarge}
          activeOpacity={0.85}
          onPress={() => dispatch(navigate('Agendamento'))}>
          <Image
            source={require('../figures/imagem_calendario.png')}
            style={styles.cardImage}
            resizeMode="cover"
          />
          <Text style={styles.cardLargeText}>Calendário</Text>
        </TouchableOpacity>

        {/* Linha inferior: shake + modalidades */}
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.cardSmall, styles.cardLeft]}
            activeOpacity={0.85}
            onPress={() => dispatch(navigate('Surpresa'))}>
            <Image
              source={require('../figures/imagem_shake.png')}
              style={styles.cardImage}
              resizeMode="cover"
            />
            <Text style={styles.cardSmallText}>{'Shake\nChallenge'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cardSmall, styles.cardRight]}
            activeOpacity={0.85}
            onPress={() => dispatch(navigate('Desportos'))}>
            <Image
              source={require('../figures/imagem_modalidade.png')}
              style={styles.cardImage}
              resizeMode="cover"
            />
            <Text style={styles.cardSmallText}>Modalidades</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.redPrimary,
    textAlign: 'center',
    marginBottom: 28,
  },
  cardLarge: {
    height: 220,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 2,
    marginBottom: 20,
  },
  cardImage: {
    flex: 1,
    width: '100%',
  },
  cardLargeText: {
    fontSize: 22,
    color: COLORS.black,
    padding: 16,
    backgroundColor: COLORS.white,
  },
  row: {
    flexDirection: 'row',
  },
  cardSmall: {
    flex: 1,
    height: 165,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
  },
  cardLeft: {
    marginRight: 8,
  },
  cardRight: {
    marginLeft: 8,
  },
  cardSmallText: {
    fontSize: 14,
    color: COLORS.black,
    textAlign: 'center',
    paddingVertical: 14,
    backgroundColor: COLORS.white,
  },
});

export default HomeScreen;