import React, { useContext, useEffect, useState, useMemo } from 'react';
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
import { setAulas, addInscricao } from '../context/Actions';
import { getAulas, getInscricoes, createInscricao } from '../services/api';
import BottomBar from '../components/BottomBar';
import { COLORS } from '../theme/colors';

const DIAS_SEMANA = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
];

const DIAS_CURTOS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const normalizarTexto = texto =>
  String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const formatarHora = valorHora => {
  if (!valorHora) return '';
  const str = String(valorHora);
  if (str.includes('T')) {
    return str.split('T')[1].substring(0, 5);
  }
  return str;
};

const gerarProximosDias = (quantidade = 14) => {
  const dias = [];
  const hoje = new Date();

  for (let i = 1; i <= quantidade; i++) {
    const data = new Date(hoje);
    data.setDate(hoje.getDate() + i);

    const dd = String(data.getDate()).padStart(2, '0');
    const mm = String(data.getMonth() + 1).padStart(2, '0');
    const yyyy = data.getFullYear();

    dias.push({
      key: `${dd}/${mm}/${yyyy}`,
      dataFormatada: `${dd}/${mm}/${yyyy}`,
      diaNumero: dd,
      diaCurto: DIAS_CURTOS[data.getDay()],
      diaSemana: DIAS_SEMANA[data.getDay()],
    });
  }
  return dias;
};

const CalendarioScreen = () => {
  const { state, dispatch } = useContext(AppContext);
  const proximosDias = useMemo(() => gerarProximosDias(14), []);
  const [diaSelecionado, setDiaSelecionado] = useState(proximosDias[0]);
  const [loading, setLoading] = useState(false);
  const [submittingId, setSubmittingId] = useState(null);

  useEffect(() => {
    const carregarAulas = async () => {
      try {
        setLoading(true);
        const lista = await getAulas();
        dispatch(setAulas(lista));
      } catch (error) {
        Alert.alert('Erro', 'Falha de rede: verifica a ligação à internet.');
      } finally {
        setLoading(false);
      }
    };

    carregarAulas();
  }, [dispatch]);

  const aulasDoDia = (state.aulas || []).filter(
    aula =>
      normalizarTexto(aula.dia_semana) ===
      normalizarTexto(diaSelecionado.diaSemana),
  );

  const handleInscrever = async aula => {
    if (state.user?.professor) {
      Alert.alert('Aviso', 'Os instrutores não se podem inscrever em aulas!');
      return;
    }

    const usernameLogado = state.user?.nome || 'Aluno Desconhecido';
    const dataFormatada = diaSelecionado.dataFormatada;

    try {
      setSubmittingId(aula._id);

      const listaInscritos = await getInscricoes({
        id_aula: aula._id,
        data_aula: dataFormatada,
      });

      const foiCancelada = listaInscritos.some(
        insc => insc.username_aluno === 'AULA_CANCELADA',
      );
      if (foiCancelada) {
        Alert.alert('Aula Cancelada', 'Esta aula foi cancelada pelo instrutor!');
        return;
      }

      if (listaInscritos.length >= Number(aula.lotacao)) {
        Alert.alert(
          'Esgotado',
          `A lotação máxima é de ${aula.lotacao} vagas.`,
        );
        return;
      }

      const jaInscrito = listaInscritos.some(
        insc => insc.username_aluno === usernameLogado,
      );
      if (jaInscrito) {
        Alert.alert('Aviso', 'Já estás inscrito nesta aula!');
        return;
      }

      const novaInscricao = await createInscricao({
        id_aula: aula._id,
        username_aluno: usernameLogado,
        data_aula: dataFormatada,
        modalidade: aula.modalidade,
      });

      dispatch(addInscricao(novaInscricao));
      Alert.alert(
        'Sucesso',
        `Inscrição confirmada em ${aula.modalidade} (${dataFormatada})!`,
      );
    } catch (error) {
      Alert.alert('Erro', 'Falha ao efetuar inscrição. Tenta de novo.');
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>Calendário</Text>
        <Text style={styles.subtitle}>
          Escolhe um dia a partir de amanhã ({diaSelecionado.diaSemana},{' '}
          {diaSelecionado.dataFormatada})
        </Text>

        {/* seletor horizontal*/}
        <View style={styles.calendarCard}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={proximosDias}
            keyExtractor={item => item.key}
            renderItem={({ item }) => {
              const ativo = item.key === diaSelecionado.key;
              return (
                <TouchableOpacity
                  style={[styles.dayChip, ativo && styles.dayChipActive]}
                  onPress={() => setDiaSelecionado(item)}>
                  <Text
                    style={[styles.dayShort, ativo && styles.dayTextActive]}>
                    {item.diaCurto}
                  </Text>
                  <Text style={[styles.dayNum, ativo && styles.dayTextActive]}>
                    {item.diaNumero}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.redPrimary}
            style={styles.loader}
          />
        ) : (
          <FlatList
            data={aulasDoDia}
            keyExtractor={item => item._id}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                Sem aulas marcadas para {diaSelecionado.diaSemana}.
              </Text>
            }
            renderItem={({ item }) => (
              <View style={styles.aulaCard}>
                <Text style={styles.aulaModalidade}>{item.modalidade}</Text>
                <Text style={styles.aulaProfessor}>{item.professor}</Text>

                <View style={styles.aulaMetaRow}>
                  <Text style={styles.aulaHora}>
                    {item.dia_semana} • {formatarHora(item.hora)}
                  </Text>
                  <Text style={styles.aulaDuracao}> • {item.duracao}</Text>
                </View>

                <TouchableOpacity
                  style={styles.btnInscrever}
                  disabled={submittingId === item._id}
                  onPress={() => handleInscrever(item)}>
                  {submittingId === item._id ? (
                    <ActivityIndicator color={COLORS.white} />
                  ) : (
                    <Text style={styles.btnInscreverText}>INSCREVER</Text>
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
    backgroundColor: COLORS.bgLight,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.black,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  calendarCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 16,
    elevation: 2,
  },
  dayChip: {
    width: 58,
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: COLORS.bgLight,
  },
  dayChipActive: {
    backgroundColor: COLORS.redPrimary,
  },
  dayShort: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  dayNum: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: 2,
  },
  dayTextActive: {
    color: COLORS.white,
  },
  loader: {
    marginTop: 32,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 15,
    marginTop: 32,
  },
  aulaCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    elevation: 2,
  },
  aulaModalidade: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  aulaProfessor: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  aulaMetaRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  aulaHora: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.redPrimary,
  },
  aulaDuracao: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  btnInscrever: {
    backgroundColor: COLORS.redPrimary,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  btnInscreverText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 15,
  },
});

export default CalendarioScreen;