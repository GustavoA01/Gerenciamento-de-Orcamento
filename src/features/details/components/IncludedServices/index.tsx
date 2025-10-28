import { ServiceListItem } from "@/components/ServiceListItem"
import { FormCardContainer } from "@/components/ui/FormCardContainer"
import { View } from "react-native"

export const IncludedServices = () => {
  return (
    <FormCardContainer iconName="note-text-outline" title="Serviços inclusos">
      <View>
        <ServiceListItem
          numberOfLines={2}
          serviceName="Design de interfaces"
          serviceDescription="Criação de wireframes e protótipos de alta fidelidade"
        />
        <ServiceListItem
          numberOfLines={2}
          serviceName="Design de interfaces"
          serviceDescription="Criação de wireframes"
        />
      </View>
    </FormCardContainer>
  )
}
