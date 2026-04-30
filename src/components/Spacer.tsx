import { View } from "react-native"

type SpacerProps = {
    margin?: any
}
export const Spacer = ({margin}: SpacerProps) => {
    return (
       <View style={{margin: margin}}/>
    )
}

