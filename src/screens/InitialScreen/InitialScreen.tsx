import {
    StyleSheet,
    Text,
    View,
    Pressable,
    Image,
  } from 'react-native'
  import React from 'react'
  import navigationStrings from '../../navigations/navigationStrings'
  import { saveUserData } from '../../redux/reducers/auth'
  import store from '../../redux/store'
  import WrapperContainer from '../../components/WrapperContainer'
import { styles } from './styles'
import imagePath from '../../constants/imagePath'
  
  const { dispatch } = store
  
  const InitialScreen = ({ navigation }: any) => {
  
    const onLogin = () => {
      dispatch(saveUserData({ isLogin: true }))
    }
    const onSignupPress = () => {
        navigation.navigate(navigationStrings.SIGNUP)
    }
    return (
      <WrapperContainer>
        <View style={styles.container}>
        
        <View style={styles.upperContainer}>

          {/* Logo */}
          <View style={styles.logoContainer}>
            {/* <Imagrequire(e
              source={require('../../assets/logo.png')} // replace with your logo
              style={styles.logo}
            /> */}
            <Text style={styles.title}>SOCIAL <Text style={styles.green}>APP</Text></Text>
            <Text style={styles.subtitle}>ANDROID/IOS</Text>
          </View>
        </View>

  
          {/* Terms Text */}
          <Text style={styles.terms}>
            By clicking "Log In", you agree with our{' '}
            <Text style={styles.link}>Terms</Text>. Learn how we process your data in our{' '}
            <Text style={styles.link}>Privacy policy</Text>.
          </Text>
  
          {/* Phone Login */}
          <Pressable style={styles.phoneBtn} onPress={() => navigation.navigate(navigationStrings.LOGIN)}>
            <Text style={styles.phoneText}>Log In with Email/Phone</Text>
          </Pressable>
  
          {/* OR */}
          <Text style={styles.or}>or</Text>
  
          {/* Social Buttons */}
          <Pressable style={styles.socialBtn}>
            <Image source={imagePath.googleIcon} style={styles.signinlogo}/>
            <Text style={styles.socialText}>Log In with Google</Text>
          </Pressable>
  
          <Pressable style={styles.socialBtn}>
          <Image source={imagePath.facebookIcon} style={styles.signinlogo}/>

            <Text style={styles.socialText}>Log In with Facebook</Text>
          </Pressable>
  
          <Pressable style={styles.socialBtn}>
          <Image source={imagePath.appleIcon} style={styles.signinlogo}/>
            <Text style={styles.socialText}>Log In with Apple</Text>
          </Pressable>
  
          {/* Footer */}
          <Text style={styles.footer}>
            New here? <Pressable onPress={onSignupPress}><Text style={styles.link}>Sign Up</Text></Pressable>
          </Text>
  
        </View>
      </WrapperContainer>
    )
  }
  
  export default InitialScreen
