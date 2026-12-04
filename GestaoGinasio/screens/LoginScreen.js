import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import AppContext from '../context/AppContext';
import { loginSuccess, navigate } from '../context/Actions';
import { COLORS } from '../theme/colors';

const LoginScreen = () => {
  const { dispatch } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    //login temporario
    dispatch(
      loginSuccess({
        _id: 'mock-1',
        nome: 'Aluno Teste',
        email: email.trim(),
        professor: false,
      }),
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <Text style={styles.logoText}>+</Text>
      </View>

      <Text style={styles.title}>ISEPGYM</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={COLORS.textHint}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor={COLORS.textHint}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>ENTRAR</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => dispatch(navigate('Register'))}>
        <Text style={styles.link}>Não tem conta? Criar Conta</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
    justifyContent: 'center',
    padding: 32,
  },
  logoBox: {
    width: 90,
    height: 90,
    borderRadius: 16,
    backgroundColor: COLORS.redPrimary,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoText: {
    color: COLORS.white,
    fontSize: 52,
    fontWeight: 'bold',
    lineHeight: 56,
  },
  title: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
  },
  input: {
    backgroundColor: COLORS.bgDark,
    borderWidth: 2,
    borderColor: COLORS.redPrimary,
    borderRadius: 12,
    padding: 16,
    color: COLORS.white,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: COLORS.redPrimary,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  link: {
    color: COLORS.redPrimary,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 15,
  },
});

export default LoginScreen;