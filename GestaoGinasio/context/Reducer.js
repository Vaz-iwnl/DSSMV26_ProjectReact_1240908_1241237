import { LOGIN_SUCCESS, LOGOUT, NAVIGATE } from './Actions';

const reducer = (state, action) => {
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
    default:
      return state;
  }
};

export default reducer;