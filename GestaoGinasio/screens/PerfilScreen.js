import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import AppContext from '../context/AppContext';
import { logout } from '../context/Actions';
import { updateUserPassword } from '../services/api';
import BottomBar from '../components/BottomBar';
import { COLORS } from '../theme/colors';

const PerfilScreen = () => {
  const { state, dispatch } = useContext(AppContext);
  const [novaPassword, setNovaPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAlterarPassword = async () => {
    if (!novaPassword.trim() || !confirmarPassword.trim()) {
      Alert.alert('Atenção', 'Preencha ambos os campos da password.');
      return;
    }

    if (novaPassword.trim() !== confirmarPassword.trim()) {
      Alert.alert('Erro', 'As passwords não coincidem.');
      return;
    }

    try {
      setLoading(true);
      await updateUserPassword(state.user._id, {
        nome: state.user.nome,
        email: state.user.email,
        professor: state.user.professor,
        active: true,
        password: novaPassword.trim(),
      });

      setNovaPassword('');
      setConfirmarPassword('');
      Alert.alert('Sucesso', 'Password alterada com sucesso!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar a password.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Terminar Sessão', 'Tens a certeza que queres sair?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () => dispatch(logout()),
      },
    ]);
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Perfil</Text>

        {/* Cartão com os dados do utilizador */}
        <View style={styles.card}>
          <Text style={styles.userName}>
            {state.user?.nome || 'Utilizador'}
          </Text>
          <Text style={styles.userEmail}>{state.user?.email}</Text>
          <Text style={styles.userRole}>
            {state.user?.professor ? 'Professor' : 'Aluno'}
          </Text>
        </View>

        {/* Secção de alterar password */}
        <Text style={styles.sectionTitle}>Alterar Password</Text>

        <TextInput
          style={styles.input}
          placeholder="Nova password"
          placeholderTextColor={COLORS.textHint}
          secureTextEntry
          value={novaPassword}
          onChangeText={setNovaPassword}
        />

        <TextInput
          style={styles.input}
          placeholder="Confirmar nova password"
          placeholderTextColor={COLORS.textHint}
          secureTextEntry
          value={confirmarPassword}
          onChangeText={setConfirmarPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleAlterarPassword}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.buttonText}>GUARDAR PASSWORD</Text>
          )}
        </TouchableOpacity>

        {/* Botão de Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>TERMINAR SESSÃO (LOGOUT)</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomBar />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  content: {
    padding: 24,
    paddingTop: 32,
  },
  title: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 12,
    padding: 20,
    marginBottom: 28,
    alignItems: 'center',
  },
  userName: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  userEmail: {
    color: '#CCCCCC',
    fontSize: 15,
    marginTop: 4,
  },
  userRole: {
    color: COLORS.redPrimary,
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 8,
    textTransform: 'uppercase',
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    backgroundColor: COLORS.bgDark,
    borderWidth: 2,
    borderColor: COLORS.redPrimary,
    borderRadius: 12,
    padding: 14,
    color: COLORS.white,
    marginBottom: 14,
    fontSize: 16,
  },
  button: {
    backgroundColor: COLORS.redPrimary,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.redPrimary,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
  logoutButtonText: {
    color: COLORS.redPrimary,
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default PerfilScreen;
