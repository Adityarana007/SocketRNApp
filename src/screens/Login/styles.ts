import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
    },
  
    row: {
      flexDirection: 'row',
      gap: 10,
      marginBottom: 15,
      marginTop: 40
    },
  
    countryBox: {
        backgroundColor: '#3a3a3a',
        paddingHorizontal: 15,
        height: 55,
        justifyContent: 'center',
        borderRadius: 10,
      },
  
    countryText: {
      color: '#fff',
    },
  
    optionsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: 15,
    },
  
    link: {
      color: '#4da6ff',
    },
  
    loginBtn: {
      backgroundColor: '#ff3b30',
      paddingVertical: 16,
      borderRadius: 10,
      alignItems: 'center',
      marginTop: 20,
    },
  
    loginText: {
      color: '#fff',
      fontWeight: '700',
    },
    title: {
        color: '#fff',
        fontSize: 26,
        fontWeight: '700',
      },
      subtitle: {
        color: '#aaa',
        marginTop: 5,
      },
  })