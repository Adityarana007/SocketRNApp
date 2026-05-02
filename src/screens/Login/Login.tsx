import React from 'react';
import { Text, View, Pressable } from 'react-native';
import WrapperContainer from '../../components/WrapperContainer';
import Header from '../../components/Header';
import AppTextInput from '../../components/AppTextInput';
import { styles } from './styles';
import store from '../../redux/store';
import { saveUserData } from '../../redux/reducers/auth';
import { useSelector } from 'react-redux';
import colors from '../../styles/colors';

const { dispatch } = store;

const LoginScreen = ({ navigation }: any) => {
    const isDarkTheme = useSelector(state => state.appSettings?.isDark);
  // const isDarkTheme = false;

  const onPressLogin = () => {
    dispatch(saveUserData({ isLogin: true }));
  };
  return (
    <WrapperContainer>
      <View style={styles.container}>
        {/* Header */}
        <Header />

        <Text style={{...styles.title, color: isDarkTheme ? colors.white : colors.primaryBlack }}>Welcome back!</Text>
        <Text style={styles.subtitle}>
          We are happy to see. You can login to continue.
        </Text>

        {/* Phone Row */}
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <AppTextInput
              placeholder="Email or Mobile number"
              maxLength={10}
            />
          </View>
        </View>

        {/* Password */}
        <AppTextInput
          placeholder="Password"
          secureTextEntry
          rightText="Show"
          isPassword
        />

        {/* Options */}
        <View style={styles.optionsRow}>
          <Text style={styles.link}>Use OTP</Text>
          <Text style={styles.link}>Forgot password?</Text>
        </View>

        {/* Login Button */}
        <Pressable style={styles.loginBtn} onPress={onPressLogin}>
          <Text style={styles.loginText}>LOGIN</Text>
        </Pressable>
      </View>
    </WrapperContainer>
  );
};

export default LoginScreen;
