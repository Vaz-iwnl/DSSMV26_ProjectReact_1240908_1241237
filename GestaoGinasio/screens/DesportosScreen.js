import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { getDesportos } from '../services/api';
import BottomBar from '../components/BottomBar';
import { COLORS } from '../theme/colors';

const DesportosScreen = () => {
  const [desportos, setDesportos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const carregarDesportos = useCallback(async () => {
    try {
      const lista = await getDesportos();
      setDesportos(lista);
    } catch (error) {
      console.error('Erro ao buscar desportos:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    carregarDesportos();
  }, [carregarDesportos]);

  const onRefresh = () => {
    setRefreshing(true);
    carregarDesportos();
  };

  const renderCard = ({ item }) => (
    <View style={styles.card}>
      {item.imagemUrl ? (
        <Image
          source={{ uri: item.imagemUrl }}
          style={styles.cardImage}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.cardImage, styles.imagePlaceholder]}>
          <Text style={styles.placeholderText}>Sem imagem</Text>
        </View>
      )}

      {}
      <View style={styles.cardContent}>
        <Text style={styles.sportName}>{item.nome || item.modalidade}</Text>

        {item.professor ? (
          <View style={styles.professorBadge}>
            <Text style={styles.professorText}>Prof. {item.professor}</Text>
          </View>
        ) : null}

        <Text style={styles.description}>
          {item.descricao || 'Sem descrição disponível.'}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Desportos</Text>
        <Text style={styles.subtitle}>Explora as modalidades disponíveis</Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.redPrimary} />
        </View>
      ) : (
        <FlatList
          data={desportos}
          keyExtractor={item => item._id}
          renderItem={renderCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={COLORS.redPrimary}
            />
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>
                Nenhum desporto encontrado.
              </Text>
            </View>
          }
        />
      )}

      <BottomBar />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 14,
  },
  title: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#AAAAAA',
    fontSize: 14,
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    marginBottom: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333333',
    elevation: 4,
  },
  cardImage: {
    width: '100%',
    height: 170,
    backgroundColor: '#2A2A2A',
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#888888',
    fontSize: 14,
  },
  cardContent: {
    padding: 16,
  },
  sportName: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  professorBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.redPrimary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 10,
  },
  professorText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  description: {
    color: '#CCCCCC',
    fontSize: 14,
    lineHeight: 20,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    color: '#AAAAAA',
    fontSize: 16,
  },
});

export default DesportosScreen;
