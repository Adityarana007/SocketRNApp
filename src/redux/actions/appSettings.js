import { clearUserData } from '../../utils/utils';
import { changeLang,changeTheme } from '../reducers/appSettings';
import { saveUserData } from '../reducers/auth';
import store from '../store';
import types from '../types';
const { dispatch } = store;


export const changeLanguage = (data) => {
  dispatch(changeLang(data)); //saveUserData is a function which is define in reducer state
};

export function changeThemeAction (data) {
  dispatch(changeTheme(data));
}

