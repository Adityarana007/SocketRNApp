// components/AppTextInput.tsx
import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, Pressable } from 'react-native';

const AppTextInput = ({ placeholder, isPassword, keyboardType, maxLength }: any) => {
  const [secure, setSecure] = useState(isPassword);
  return (
    <View style={styles.container}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#888"
        style={styles.input}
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
