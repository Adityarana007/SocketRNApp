import { StyleProp, StyleSheet, Text, TextStyle, View } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux';
import colors from '../styles/colors';

type props = {
    text: string,
    style?: StyleProp<TextStyle>,
    children?: React.ReactNode
}
const TextComp = ({text='', style, children}: props) => {
  const isDarkTheme = useSelector(state => state.appSettings?.isDark);

  return (
      <Text style={{...styles.textStyle, ...style, color: isDarkTheme ? colors.white : colors.primaryBlack}}>{text} {children}</Text>
  )
}

export default TextComp

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 12
    }
})