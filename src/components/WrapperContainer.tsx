import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import colors from '../styles/colors';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
    children: React.ReactNode;
    style?: any;
};

const WrapperContainer = ({ children, style }: Props) => {
  return (
    <SafeAreaView style={{ ...styles.container, ...style, }}>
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
