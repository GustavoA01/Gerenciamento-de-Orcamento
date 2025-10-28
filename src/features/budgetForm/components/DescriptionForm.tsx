import { InputController } from "@/components/InputController"
import { FormCardContainer } from "@/components/ui/FormCardContainer"
import { View } from "react-native"
import { FormDataType } from "../container/Form"
import { useFormContext } from "react-hook-form"

export const DescriptionForm = () => {
  const { control } = useFormContext<FormDataType>()
  
  return (
    <FormCardContainer iconName="store" title="Informações gerais">
      <View style={{ alignItems: "center", marginVertical: 16 }}>
        <InputController<FormDataType>
          name="title"
          control={control}
          style={{width: 318}}
          label="Título"
        />

        <InputController<FormDataType>
          name="client"
          control={control}
          style={{width: 318}}
          label="Cliente"
        />
      </View>
    </FormCardContainer>
  )
}
