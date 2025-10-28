import { Controller, FieldValues, UseControllerProps } from "react-hook-form"
import { TextInputProps } from "react-native-paper"
import { Input } from "../ui/Input"

type InputControllerProps<FormType extends FieldValues> = TextInputProps &
  UseControllerProps<FormType>

export const InputController = <FormType extends FieldValues>({
  control,
  name,
  rules,
  ...inputProps
}: InputControllerProps<FormType>) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value } }) => (
        <Input onChangeText={onChange} value={value} {...inputProps} />
      )}
    />
  )
}
