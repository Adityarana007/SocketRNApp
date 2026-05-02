import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import React from 'react';
import colors from '../styles/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

type Props = {
    children: React.ReactNode;
    style?: any;
};

const WrapperContainer = ({ children, style }: Props) => {
  const isDarkTheme = useSelector(state => state.appSettings?.isDark);
  // const isDarkTheme = false;
  console.log('isDarkTheme_', isDarkTheme);
  // let theme = useColorScheme();
  // console.log('colortheme', theme)
  return (
    <SafeAreaView style={{ ...styles.container, ...style, backgroundColor: isDarkTheme ? colors.primaryBlack : colors.white}}>
      {children}
    </SafeAreaView>
  );
};

export default WrapperContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primaryBlack,
  },
});
