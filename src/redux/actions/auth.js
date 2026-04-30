import { clearUserData } from '../../utils/utils';
import { saveUserData } from '../reducers/auth';
import store from '../store';
import types from '../types';
const { dispatch } = store;


export const login = (data) => {
  dispatch(saveUserData(data)); //saveUserData is a function which is define in reducer state
};

export function logout() {
  dispatch({ type: types.CLEAR_REDUX_STATE });
  clearUserData();
}

