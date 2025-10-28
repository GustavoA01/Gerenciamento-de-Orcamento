import { theme } from "@/themes"
import { TextInput, TextInputProps } from "react-native-paper"
import { StyleProp, ViewStyle } from "react-native"

type InputProps = TextInputProps & {style?: StyleProp<ViewStyle>}

export const Input = ({style, ...props}: InputProps) => {
  return (
    <TextInput
      mode="outlined"
      textColor={theme.colors.gray[500]}
      outlineColor={theme.colors.gray[300]}
      outlineStyle={{ borderRadius: 30 }}
      style={[style]}
      {...props}
    />
  )
}