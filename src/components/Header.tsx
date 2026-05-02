// components/Header.tsx
import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import colors from '../styles/colors';

type Props = {
    onLeftHeaderPress?: any
}

const Header = ({ onLeftHeaderPress }: Props) => {
    const navigation = useNavigation();
  const isDarkTheme = useSelector(state => state.appSettings?.isDark);
  // const isDarkTheme = false;

  return (
    <View style={styles.container}>
      <Pressable onPress={!!onLeftHeaderPress ? onLeftHeaderPress : () => navigation.goBack()}>
        <Text style={{...styles.back, color: isDarkTheme ? colors.white : colors.primaryBlack}}>←</Text>
      </Pressable>


    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
  },
  back: {
    color: '#fff',
    fontSize: 22,
    marginBottom: 10,
  },
 
})