import React from 'react';
import { Text, View } from 'react-native';
import fonts from '../../assets/fonts';
import strings from "../../constants/lang"
const HomeScreen = () => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: fonts.BOLD, fontSize: 20 }}>{strings.HOME}</Text>
    </View>
  );
};

export default HomeScreen;
