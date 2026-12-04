export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGOUT = 'LOGOUT';
export const NAVIGATE = 'NAVIGATE';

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