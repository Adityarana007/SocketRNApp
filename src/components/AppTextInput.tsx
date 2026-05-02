// components/AppTextInput.tsx
import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, Pressable } from 'react-native';
import { useSelector } from 'react-redux';
import colors from '../styles/colors';

const AppTextInput = ({ placeholder, isPassword, keyboardType, maxLength }: any) => {
  const [secure, setSecure] = useState(isPassword);
  const isDarkTheme = useSelector(state => state.appSettings?.isDark);

  
  return (
    <View style={{...styles.container, backgroundColor: isDarkTheme ? colors.secondaryBlack : colors.blackOpacity10}}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#888"
        style={{...styles.input, color: isDarkTheme ? colors.white : colors.primaryBlack}}
        secureTextEntry={secure}
        keyboardType={keyboardType}
        maxLength={maxLength}
      />

      {isPassword && (
        <Pressable onPress={() => setSecure(!secure)}>
          <Text style={styles.right}>{secure ? 'Show' : 'Hide'}</Text>
        </Pressable>
      )}
    </View>
  );
};

export default AppTextInput;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#3a3a3a',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 55, // 👈 fixed height
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  input: {
    flex: 1,
    color: '#fff',
  },

  right: {
    color: '#aaa',
    fontWeight: '500',
  },
});
