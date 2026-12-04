import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AppContext from '../context/AppContext';
import { navigate } from '../context/Actions';
import { COLORS } from '../theme/colors';

const BottomBar = () => {
  const { state, dispatch } = useContext(AppContext);
  const isProfessor = state.user?.professor;

  const abrirAulas = () => {
    dispatch(navigate(isProfessor ? 'MenuInstrutor' : 'MinhasAulas'));
  };

  return (
    <View style={styles.bar}>
      <TouchableOpacity
        style={styles.item}
        onPress={() => dispatch(navigate('Home'))}>
        <Text
          style={[
            styles.label,
            state.currentScreen === 'Home' && styles.activeLabel,
          ]}>
          Início
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} onPress={abrirAulas}>
        <Text
          style={[
            styles.label,
            (state.currentScreen === 'MinhasAulas' ||
              state.currentScreen === 'MenuInstrutor') &&
              styles.activeLabel,
          ]}>
          {isProfessor ? 'Aulas' : 'Minhas Aulas'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.item}
        onPress={() => dispatch(navigate('Perfil'))}>
        <Text
          style={[
            styles.label,
            state.currentScreen === 'Perfil' && styles.activeLabel,
          ]}>
          Perfil
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    height: 76,
    backgroundColor: COLORS.bgDark,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 10,
    elevation: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  label: {
    color: COLORS.textHint,
    fontSize: 13,
    fontWeight: '600',
  },
  activeLabel: {
    color: COLORS.redPrimary,
  },
});

export default BottomBar;