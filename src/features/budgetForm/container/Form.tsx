import { useState } from "react"
import { DescriptionForm } from "../components/DescriptionForm"
import { AddServicesForm } from "../components/AddServicesForm"
import { StatusForm } from "../components/StatusForm"
import { ScrollView } from "react-native-gesture-handler"
import { InvestmentArea } from "../components/InvestmentArea"
import { Button, Divider } from "react-native-paper"
import { View } from "react-native"
import { theme } from "@/themes"
import { router } from "expo-router"
import { FormProvider, useForm } from "react-hook-form"
import { Status } from "@/utils/constants"

export type ServiceType = {
  name: string
  description: string
  price: number
  quantity: number
}

export type FormDataType = {
  title: string
  client: string
  status: Status
  services: ServiceType[]
}

export const Form = () => {
  const [selectedStatus, setSelectedStatus] = useState<Status>("sketch")
  const methods = useForm<FormDataType>()
  const { handleSubmit } = methods

  const handleFormData = (data: FormDataType) => {
    data.status = selectedStatus
    console.log(data)
  }

  const handleAddNewService = (data: ServiceType) => {}

  return (
    <ScrollView style={{ paddingHorizontal: 16 }}>
      <FormProvider {...methods}>
        <DescriptionForm />

        <StatusForm
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />
        <AddServicesForm />
        <InvestmentArea />

        <Divider />

        <View
          style={{
            flexDirection: "row",
            gap: 12,
            marginHorizontal: "auto",
            marginVertical: 16,
          }}
        >
          <Button
            onPress={() => router.back()}
            mode="outlined"
            buttonColor={theme.colors.gray[100]}
          >
            Cancelar
          </Button>

          <Button
            onPress={handleSubmit(handleFormData)}
            mode="contained"
            icon="check"
          >
            Salvar
          </Button>
        </View>
      </FormProvider>
    </ScrollView>
  )
}
