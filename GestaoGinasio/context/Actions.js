export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGOUT = 'LOGOUT';
export const NAVIGATE = 'NAVIGATE';

// Ações CRUD para a coleção Aulas
export const SET_AULAS = 'SET_AULAS';
export const ADD_AULA = 'ADD_AULA';
export const UPDATE_AULA = 'UPDATE_AULA';
export const DELETE_AULA = 'DELETE_AULA';

export const loginSuccess = user => ({
  type: LOGIN_SUCCESS,
  payload: user,
});

export const logout = () => ({
  type: LOGOUT,
});

export const navigate = (screen, params = null) => ({
  type: NAVIGATE,
  payload: { screen, params },
});

export const setAulas = lista => ({
  type: SET_AULAS,
  payload: lista,
});

export const addAula = item => ({
  type: ADD_AULA,
  payload: item,
});

export const updateAulaAction = item => ({
  type: UPDATE_AULA,
  payload: item,
});

export const deleteAulaAction = id => ({
  type: DELETE_AULA,
  payload: id,
});

export const ADD_INSCRICAO = 'ADD_INSCRICAO';

export const addInscricao = item => ({
  type: ADD_INSCRICAO,
  payload: item,
});