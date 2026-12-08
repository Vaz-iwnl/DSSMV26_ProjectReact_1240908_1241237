import React, { useContext, useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import AppContext from '../context/AppContext';
import {
  setAulas,
  addAula,
  updateAulaAction,
  deleteAulaAction,
} from '../context/Actions';
import { getAulas, createAula, updateAula, deleteAula } from '../services/api';
import BottomBar from '../components/BottomBar';
import { COLORS } from '../theme/colors';

// Limpa o formato ISO da RestDB (ex: "1970-01-01T10:00:00.000Z" -> "10:00")
const formatarHora = valorHora => {
  if (!valorHora) return '';
  const str = String(valorHora);
  if (str.includes('T')) {
    return str.split('T')[1].substring(0, 5);
  }
  return str;
};

const AgendamentoScreen = () => {
  const { state, dispatch } = useContext(AppContext);
  const [modalidade, setModalidade] = useState('');
  const [diaSemana, setDiaSemana] = useState('');
  const [hora, setHora] = useState('');
  const [duracao, setDuracao] = useState('60 min');
  const [lotacao, setLotacao] = useState('16');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const carregarDados = useCallback(async () => {
    try {
      setLoading(true);
      const lista = await getAulas();
      dispatch(setAulas(lista));
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível ligar à API.');
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  const handleGuardar = async () => {
    if (!modalidade.trim() || !diaSemana.trim() || !hora.trim()) {
      Alert.alert('Atenção', 'Preenche modalidade, dia da semana e hora.');
      return;
    }

    const payload = {
      modalidade: modalidade.trim(),
      professor: state.user?.nome || 'Nuno Santos',
      dia_semana: diaSemana.trim(),
      hora: hora.trim(),
      duracao: duracao.trim() || '60 min',
      lotacao: Number(lotacao) || 16,
    };

    try {
      setLoading(true);
      if (editingId) {
        const atualizado = await updateAula(editingId, payload);
        dispatch(updateAulaAction(atualizado));
        setEditingId(null);
      } else {
        const criado = await createAula(payload);
        dispatch(addAula(criado));
      }
      limparFormulario();
    } catch (error) {
      Alert.alert('Erro', 'Falha ao guardar aula na base de dados.');
    } finally {
      setLoading(false);
    }
  };

  const limparFormulario = () => {
    setModalidade('');
    setDiaSemana('');
    setHora('');
    setDuracao('60 min');
    setLotacao('16');
  };

  const iniciarEdicao = item => {
    setEditingId(item._id);
    setModalidade(item.modalidade);
    setDiaSemana(item.dia_semana);
    setHora(formatarHora(item.hora));
    setDuracao(item.duracao || '60 min');
    setLotacao(String(item.lotacao || 16));
  };

  const handleApagar = async id => {
    try {
      setLoading(true);
      await deleteAula(id);
      dispatch(deleteAulaAction(id));
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível apagar a aula.');
    } finally {
      setLoading(false);
    }
  };

  const aulasDoProfessor = (state.aulas || []).filter(
    item =>
      item.professor?.toLowerCase().trim() ===
      state.user?.nome?.toLowerCase().trim(),
  );

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>Calendário de Aulas</Text>

        <View style={styles.bannerConstrucao}>
          <Text style={styles.bannerText}>Em construção</Text>
        </View>

        {/* Formulário Create / Update */}
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Modalidade (ex: Kickboxe, Cross-fit)"
            placeholderTextColor={COLORS.textHint}
            value={modalidade}
            onChangeText={setModalidade}
          />
          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Dia (ex: Quarta)"
              placeholderTextColor={COLORS.textHint}
              value={diaSemana}
              onChangeText={setDiaSemana}
            />
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Hora (ex: 18:30)"
              placeholderTextColor={COLORS.textHint}
              value={hora}
              onChangeText={setHora}
            />
          </View>
          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Duração (ex: 60 min)"
              placeholderTextColor={COLORS.textHint}
              value={duracao}
              onChangeText={setDuracao}
            />
            <TextInput
              style={[styles.input, styles.halfInput]}
              placeholder="Lotação (ex: 16)"
              placeholderTextColor={COLORS.textHint}
              keyboardType="numeric"
              value={lotacao}
              onChangeText={setLotacao}
            />
          </View>
          <TouchableOpacity style={styles.btnPrimary} onPress={handleGuardar}>
            <Text style={styles.btnText}>
              {editingId ? 'ATUALIZAR AULA' : 'ADICIONAR AULA'}
            </Text>
          </TouchableOpacity>
        </View>

        {loading && (
          <ActivityIndicator size="large" color={COLORS.redPrimary} />
        )}

        {/* Lista de Aulas (Read + Edit + Delete) */}
        <FlatList
          data={state.aulas || []}
          keyExtractor={item => item._id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{item.modalidade}</Text>
                <Text style={styles.cardSub}>
                  {item.dia_semana} • {formatarHora(item.hora)} ({item.duracao})
                </Text>
                <Text style={styles.cardProf}>
                  Prof. {item.professor} | Lotação: {item.lotacao}
                </Text>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity
                  style={styles.btnEdit}
                  onPress={() => iniciarEdicao(item)}
                >
                  <Text style={styles.actionText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.btnDelete}
                  onPress={() => handleApagar(item._id)}
                >
                  <Text style={styles.actionText}>Apagar</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </View>
      <BottomBar />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bgDark },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 24 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 8,
    textAlign: 'center',
  },
  bannerConstrucao: {
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: COLORS.redPrimary,
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  bannerText: {
    color: COLORS.redPrimary,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  form: { marginBottom: 14 },
  input: {
    backgroundColor: COLORS.bgDark,
    borderWidth: 2,
    borderColor: COLORS.redPrimary,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    color: COLORS.white,
    fontSize: 15,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  halfInput: { width: '48%' },
  btnPrimary: {
    backgroundColor: COLORS.redPrimary,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  btnText: { color: COLORS.white, fontWeight: 'bold', fontSize: 15 },
  card: {
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#333',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardInfo: { flex: 1, paddingRight: 8 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.white },
  cardSub: { fontSize: 13, color: '#CCCCCC', marginTop: 3 },
  cardProf: { fontSize: 12, color: '#999999', marginTop: 3 },
  cardActions: { flexDirection: 'row', gap: 6 },
  btnEdit: {
    backgroundColor: '#2563eb',
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  btnDelete: {
    backgroundColor: COLORS.redPrimary,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  actionText: { color: COLORS.white, fontSize: 12, fontWeight: 'bold' },
});

export default AgendamentoScreen;
