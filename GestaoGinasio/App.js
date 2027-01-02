import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppProvider from './context/AppProvider';
import AppContext from './context/AppContext';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import AgendamentoScreen from './screens/AgendamentoScreen';
import CalendarioScreen from './screens/CalendarioScreen';
import SurpresaScreen from './screens/SurpresaScreen';
import BottomBar from './components/BottomBar';
import { COLORS } from './theme/colors';
import PerfilScreen from './screens/PerfilScreen';
import MinhasAulasScreen from './screens/MinhasAulasScreen';
import DesportosScreen from './screens/DesportosScreen';
import RegisterScreen from './screens/RegisterScreen';




const MainRouter = () => {
  const { state } = useContext(AppContext);
  console.log('[ROUTER] A renderizar ecrã:', state.currentScreen);

  switch (state.currentScreen) {
    case 'Register':
      return <RegisterScreen />;
    case 'Login':
      return <LoginScreen />;
    case 'Home':
      return <HomeScreen />;
    case 'Calendario':
      return <CalendarioScreen />;
    case 'MenuInstrutor':
      return <AgendamentoScreen />;
    case 'Surpresa':
      return <SurpresaScreen />;
    case 'Desportos':
      return <DesportosScreen />;
    case 'Perfil':
      return <PerfilScreen />;
    case 'MinhasAulas':
      return <MinhasAulasScreen />;
    default:
      return (
        <View style={styles.placeholder}>
          <View style={styles.center}>
            <Text style={styles.placeholderText}>
              Ecrã em construção: {state.currentScreen}
            </Text>
          </View>
          <BottomBar />
        </View>
      );
  }
};

const App = () => {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <SafeAreaView style={styles.root}>
          <MainRouter />
        </SafeAreaView>
      </AppProvider>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bgDark },
  placeholder: { flex: 1, backgroundColor: COLORS.bgLight },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { fontSize: 18, color: COLORS.black, fontWeight: '600' },
});

export default App;
