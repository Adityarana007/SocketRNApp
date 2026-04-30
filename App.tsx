/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { Provider } from 'react-redux';
import Routes from './src/navigations/Routes';
import store from "./src/redux/store";

const {dispatch} = store;
function App() {
  return (
    <Provider store={store}>
    <Routes />
    </Provider>
  );
}

export default App;
