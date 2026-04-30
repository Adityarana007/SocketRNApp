import { StyleSheet } from "react-native";
import fonts from "../../assets/fonts";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
    },
  
    signupBtn: {
      backgroundColor: '#ff3b30',
      paddingVertical: 16,
      borderRadius: 10,
      alignItems: 'center',
      marginBottom: 20,
    },
  
    signupText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '700',
    },
    title: {
        color: '#fff',
        fontSize: 26,
        fontFamily: fonts.SEMI_BOLD
      },
      subtitle: {
        color: '#aaa',
        fontFamily: fonts.MEDIUM

      },
  })