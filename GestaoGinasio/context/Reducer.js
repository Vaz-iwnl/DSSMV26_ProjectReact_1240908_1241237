import {
  LOGIN_SUCCESS,
  LOGOUT,
  NAVIGATE,
  SET_AULAS,
  ADD_AULA,
  UPDATE_AULA,
  DELETE_AULA,
} from './Actions';

const reducer = (state, action) => {
console.log('[FLUX - REDUCER] Action:', action.type, '| Payload:', action.payload);
  switch (action.type) {
    case LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload,
        currentScreen: 'Home',
      };
    case LOGOUT:
      return {
        ...state,
        user: null,
        currentScreen: 'Login',
        screenParams: null,
      };
    case NAVIGATE:
      return {
        ...state,
        currentScreen: action.payload.screen,
        screenParams: action.payload.params,
      };
    case SET_AULAS:
      return {
        ...state,
        aulas: action.payload,
      };
    case ADD_AULA:
      return {
        ...state,
        aulas: [...(state.aulas || []), action.payload],
      };
    case UPDATE_AULA:
      return {
        ...state,
        aulas: (state.aulas || []).map(item =>
            item._id === action.payload._id ? action.payload : item
        ),
      };
    case DELETE_AULA:
      return {
        ...state,
        aulas: (state.aulas || []).filter(
            item => item._id !== action.payload
        ),
      };
    case ADD_INSCRICAO:
      return {
          ...state,
          inscricoes: [...(state.inscricoes || []), action.payload],
      };
    default:
      return state;
  }
};

export default reducer;