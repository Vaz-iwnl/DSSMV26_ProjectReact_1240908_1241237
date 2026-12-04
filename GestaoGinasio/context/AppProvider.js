import React, { useReducer } from 'react';
import AppContext from './AppContext';
import reducer from './Reducer';

const initialState = {
  user: null,
  currentScreen: 'Login',
  screenParams: null,
  desportos: [],
  aulas: [],
  inscricoes: [],
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;