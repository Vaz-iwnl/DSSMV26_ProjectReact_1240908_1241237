import React, { useContext, useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import AppContext from '../context/AppContext';
import { setInscricoes, deleteInscricaoAction } from '../context/Actions';
import { getInscricoes, deleteInscricao } from '../services/api';
import BottomBar from '../components/BottomBar';
import { COLORS } from '../theme/colors';

const aulaAindaNaoPassou = dataStr => {
  if (!dataStr || !dataStr.includes('/')) return true;

  const [dia, mes, ano] = dataStr.split('/').map(Number);
  const dataDaAula = new Date(ano, mes - 1, dia);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  return dataDaAula >= hoje;
};

const MinhasAulasScreen = () => {
  const { state, dispatch } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const carregarMinhasAulas = useCallback(async () => {
    const usernameLogado = state.user?.nome;
    if (!usernameLogado) return;

    try {
      setLoading(true);
      const lista = await getInscricoes({ username_aluno: usernameLogado });
      dispatch(setInscricoes(lista));
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar as tuas inscrições.');
    } finally {
      setLoading(false);
    }
  }, [dispatch, state.user?.nome]);

  useEffect(() => {
    carregarMinhasAulas();
  }, [carregarMinhasAulas]);

  const confirmarCancelamento = inscricao => {
    Alert.alert(
      'Cancelar Inscrição',
      `Queres cancelar a tua inscrição em ${inscricao.modalidade} (${inscricao.data_aula})?`,
      [
        { text: 'Não', style: 'cancel' },
        {
          text: 'Sim, Cancelar',
          style: 'destructive',
          onPress: () => handleCancelar(inscricao._id),
        },
      ],
    );
  };

  const handleCancelar = async id => {
    try {
      setDeletingId(id);
      await deleteInscricao(id);
      dispatch(deleteInscricaoAction(id));
      Alert.alert('Sucesso', 'Inscrição cancelada!');
    } catch (error) {
      Alert.alert('Erro', 'Falha ao cancelar a inscrição.');
    } finally {
      setDeletingId(null);
    }
  };

  const inscricoesFuturas = (state.inscricoes || []).filter(inscricao =>
    aulaAindaNaoPassou(inscricao.data_aula),
  );

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>Minhas Aulas</Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.redPrimary}
            style={styles.loader}
          />
        ) : (
          <FlatList
            data={inscricoesFuturas}
            keyExtractor={item => item._id}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                Ainda não tens aulas marcadas.
              </Text>
            }
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.cardInfo}>
                  <Text style={styles.modalidade}>{item.modalidade}</Text>
                  <Text style={styles.data}>Data: {item.data_aula}</Text>
                </View>

                <TouchableOpacity
                  style={styles.btnCancelar}
                  disabled={deletingId === item._id}
                  onPress={() => confirmarCancelamento(item)}
                >
                  {deletingId === item._id ? (
                    <ActivityIndicator color={COLORS.white} />
                  ) : (
                    <Text style={styles.btnText}>CANCELAR</Text>
                  )}
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </View>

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
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 24,
  },
  loader: {
    marginTop: 32,
  },
  emptyText: {
    color: COLORS.textHint,
    fontSize: 15,
    textAlign: 'center',
    marginTop: 40,
  },
  card: {
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardInfo: {
    marginBottom: 12,
  },
  modalidade: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  data: {
    fontSize: 14,
    color: '#CCCCCC',
    marginTop: 4,
  },
  btnCancelar: {
    backgroundColor: COLORS.redPrimary,
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: 'center',
  },
  btnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default MinhasAulasScreen;
