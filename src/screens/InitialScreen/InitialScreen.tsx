import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import navigationStrings from '../../navigations/navigationStrings'


const InitialScreen = ({navigation}: any) => {
  return (
    <View style={styles.container}>
        <Pressable onPress={() => navigation.navigate(navigationStrings.LOGIN)}>
            <Text>InitialScreen</Text>
        </Pressable>
    </View>
  )
}

export default InitialScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})