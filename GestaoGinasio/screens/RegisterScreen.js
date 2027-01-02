import React, { useState, useContext } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
} from 'react-native';
import AppContext from '../context/AppContext';
import { loginSuccess, navigate } from '../context/Actions';
import { getUsers, createUser } from '../services/api';
import { COLORS } from '../theme/colors';

const RegisterScreen = () => {
    const { dispatch } = useContext(AppContext);
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (
            !nome.trim() ||
            !email.trim() ||
            !password.trim() ||
            !confirmPassword.trim()
        ) {
            Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
            return;
        }

        if (password.trim() !== confirmPassword.trim()) {
            Alert.alert('Atenção', 'As passwords não coincidem.');
            return;
        }

        try {
            setLoading(true);
            const users = await getUsers();

            const emailJaExiste = users.some(
                u => u.email?.toLowerCase().trim() === email.toLowerCase().trim(),
            );

            if (emailJaExiste) {
                Alert.alert('Erro', 'Já existe uma conta registada com esse email.');
                return;
            }

            const novoUser = await createUser({
                nome: nome.trim(),
                email: email.toLowerCase().trim(),
                password: password.trim(),
                professor: false,
                active: true,
            });

            Alert.alert('Sucesso', 'Conta criada com sucesso!');

            dispatch(
                loginSuccess({
                    _id: novoUser._id,
                    nome: novoUser.nome,
                    email: novoUser.email,
                    professor: Boolean(novoUser.professor),
                }),
            );
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível criar a conta.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.logoBox}>
                <Text style={styles.logoText}>+</Text>
            </View>

            <Text style={styles.title}>Criar Conta</Text>

            <TextInput
                style={styles.input}
                placeholder="Nome completo"
                placeholderTextColor={COLORS.textHint}
                value={nome}
                onChangeText={setNome}
            />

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

            <TextInput
                style={styles.input}
                placeholder="Confirmar Password"
                placeholderTextColor={COLORS.textHint}
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleRegister}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator color={COLORS.white} />
                ) : (
                    <Text style={styles.buttonText}>CRIAR CONTA</Text>
                )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => dispatch(navigate('Login'))}>
                <Text style={styles.link}>Já tem conta? Entrar</Text>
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

export default RegisterScreen;
