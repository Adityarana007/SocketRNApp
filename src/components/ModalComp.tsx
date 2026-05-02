import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native'
import React from 'react'
import Modal from 'react-native-modal'

type Props = {
    children: React.ReactNode,
    isVisible: boolean,
    onBackdropPress?: () => void,
    style?: StyleProp<ViewStyle>
}
const ModalComp = ({children, isVisible, onBackdropPress,style}: Props) => {
  return (
    <Modal isVisible={isVisible} onBackdropPress={onBackdropPress} style={{...styles.modalStyle, ...style}}>
        {children}
    </Modal>
  )
}

export default ModalComp

const styles = StyleSheet.create({
    modalStyle: {

    }
})