import React from 'react'
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native'
import WrapperContainer from '../../components/WrapperContainer'
import Header from '../../components/Header'
import AppTextInput from '../../components/AppTextInput'
import { styles } from './styles'
import { Spacer } from '../../components/Spacer'

const Signup = ({ navigation }: any) => {
  return (
    <WrapperContainer>
      <View style={styles.container}>

        {/* Header */}
        <Header
          onLeftHeaderPress={() => navigation.goBack()}
        />
        <Text style={styles.title}>Welcome back!</Text>
        <Text style={styles.subtitle}>
          We are happy to see. You can login to continue.
        </Text>

        <Spacer margin={20}/>
        {/* Inputs */}
        <AppTextInput placeholder="Username" />
        <AppTextInput placeholder="Full name" />
        <AppTextInput
          placeholder="Email"
          keyboardType="email-address"
        />

        <AppTextInput
          placeholder="Password"
          isPassword={true}
        />

        <AppTextInput
          placeholder="Confirm password"
          isPassword={true}
        />
        <Spacer margin={10}/>

        {/* Button */}
        <Pressable style={styles.signupBtn}>
          <Text style={styles.signupText}>Sign Up</Text>
        </Pressable>

      </View>
    </WrapperContainer>
  )
}

export default Signup