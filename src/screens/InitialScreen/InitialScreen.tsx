import { StyleSheet, Text, View, Pressable, Image, TouchableOpacity, Switch } from 'react-native';
import React, { useEffect, useState } from 'react';
import navigationStrings from '../../navigations/navigationStrings';
import { saveUserData } from '../../redux/reducers/auth';
import store from '../../redux/store';
import WrapperContainer from '../../components/WrapperContainer';
import { styles } from './styles';
import imagePath from '../../constants/imagePath';
import { useSelector } from 'react-redux';
import colors from '../../styles/colors';
import ModalComp from '../../components/ModalComp';
import { height, moderateScale, textScale } from '../../styles/responsiveSize';
import TextComp from '../../components/TextComp';
import fonts from '../../assets/fonts';
import changeLanguage from '../../redux/actions/appSettings'
import { changeLang, changeTheme } from '../../redux/reducers/appSettings';

const { dispatch } = store;

const InitialScreen = ({ navigation }: any) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDarkOn, setIsDarkOn] = useState(false);
  const {isDark, lang} = useSelector(state => state.appSettings);
  const onLogin = () => {
    dispatch(saveUserData({ isLogin: true }));
  };
  const onSignupPress = () => {
    navigation.navigate(navigationStrings.SIGNUP);
  };
  const onPressLang = (langValue: string) => {
    dispatch(changeLang(langValue));
    setIsModalVisible(false)
  }
  const onPressTheme = (themeValue: boolean) => {
    dispatch(changeTheme(themeValue));
    setIsModalVisible(false)
  }

  useEffect(() => {
    dispatch(changeTheme(isDarkOn));
  }, [isDarkOn])
  return (
    <WrapperContainer>
      
      <View style={styles.container}>
      <TouchableOpacity 
      onPress={() => setIsModalVisible(!isModalVisible)}
      style={{
          backgroundColor: colors.btnRed,
          padding: 16,
          borderRadius: 60,
          justifyContent: 'center',
          alignItems: 'center',
          alignSelf: 'flex-end'
        }}>
          <Text style={{...styles.langStyle, color:  colors.white}}>{lang === 'en' ? 'EN' : 'AR'}</Text>
        </TouchableOpacity>
        <View>
          
        </View>
        <View style={styles.upperContainer}>
          
          {/* Logo */}
          <View
            style={{
              ...styles.logoContainer,
              borderColor: isDark
                ? colors.whiteOpacity50
                : colors.blackOpacity50,
            }}
          >
            {/* <Imagrequire(e
              source={require('../../assets/logo.png')} // replace with your logo
              style={styles.logo}
            /> */}
            <Text
              style={{
                ...styles.title,
                color: isDark ? colors.white : colors.primaryBlack,
              }}
            >
              SOCIAL <Text style={styles.green}>APP</Text>
            </Text>
            <Text style={styles.subtitle}>ANDROID/IOS</Text>
          </View>
        </View>

        {/* Terms Text */}
        <Text style={styles.terms}>
          By clicking "Log In", you agree with our{' '}
          <Text style={styles.link}>Terms</Text>. Learn how we process your data
          in our <Text style={styles.link}>Privacy policy</Text>.
        </Text>

        {/* Phone Login */}
        <Pressable
          style={styles.phoneBtn}
          onPress={() => navigation.navigate(navigationStrings.LOGIN)}
        >
          <Text style={styles.phoneText}>Log In with Email/Phone</Text>
        </Pressable>

        {/* OR */}
        <Text style={styles.or}>or</Text>

        {/* Social Buttons */}
        <Pressable style={styles.socialBtn}>
          <Image source={imagePath.googleIcon} style={styles.signinlogo} />
          <Text style={styles.socialText}>Log In with Google</Text>
        </Pressable>

        <Pressable style={styles.socialBtn}>
          <Image source={imagePath.facebookIcon} style={styles.signinlogo} />

          <Text style={styles.socialText}>Log In with Facebook</Text>
        </Pressable>

        <Pressable style={styles.socialBtn}>
          <Image source={imagePath.appleIcon} style={styles.signinlogo} />
          <Text style={styles.socialText}>Log In with Apple</Text>
        </Pressable>

        {/* Footer */}
        <Text style={styles.footer}>
          New here?{' '}
          <Pressable onPress={onSignupPress}>
            <Text style={styles.link}>Sign Up</Text>
          </Pressable>
        </Text>
      </View>
      <ModalComp
        isVisible={isModalVisible}
        style={{ justifyContent: 'flex-end', margin: 0 }}
        onBackdropPress={() => setIsModalVisible(false)}
      >

        <View
          style={{
            backgroundColor: colors.white,
            minHeight: moderateScale(height / 4),
            borderTopLeftRadius: moderateScale(8),
            borderTopRightRadius: moderateScale(8),
            padding: moderateScale(16)
          }}
        >
          <Text style={styles.languageTextHeading}>Choose Language</Text>
          <TouchableOpacity onPress={() => onPressLang('en')} style={styles.flexRow}>
            <Text style={{...styles.languageText, color: lang === 'en' ? colors.btnRed: colors.blackOpacity60}}>English</Text> 
            <Image source={imagePath.checked} tintColor={lang === 'en' ? colors.btnRed : colors.blackOpacity60} style={styles.checkedStyle}/>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onPressLang('ar')} style={styles.flexRow}>
          <Text style={{...styles.languageText, color: lang === 'ar' ? colors.btnRed: colors.blackOpacity60}}>Arabic</Text>
          <Image source={imagePath.checked} tintColor={lang === 'ar' ? colors.btnRed : colors.blackOpacity60} style={styles.checkedStyle}/>
          </TouchableOpacity>

          <Text style={styles.themeTextHeading}>Choose Theme</Text>
          {/* <TouchableOpacity onPress={() => onPressTheme(false)} style={styles.flexRow}>
            <Text style={{...styles.languageText, color: !isDark ? colors.btnRed: colors.blackOpacity60}}>Light</Text> 
            <Image source={imagePath.checked} tintColor={!isDark ? colors.btnRed : colors.blackOpacity60} style={styles.checkedStyle}/>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onPressTheme(true)} style={styles.flexRow}>
          <Text style={{...styles.languageText, color: isDark ? colors.btnRed: colors.blackOpacity60}}>Dark</Text>
          <Image source={imagePath.checked} tintColor={isDark ? colors.btnRed : colors.blackOpacity60} style={styles.checkedStyle}/>
          </TouchableOpacity> */}
          <View style={styles.themeView}>

          <Text style={styles.themeText}>Light</Text>
          <Switch style={styles.switchView} value={isDarkOn} onChange={() => setIsDarkOn(!isDarkOn)}/>
          <Text style={styles.themeText}>Dark</Text>
          </View>

        </View>
      </ModalComp>
    </WrapperContainer>
  );
};

export default InitialScreen;
