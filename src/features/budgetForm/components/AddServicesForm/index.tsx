import { FormCardContainer } from "@/components/ui/FormCardContainer"
import { theme } from "@/themes"
import { View } from "react-native"
import { Button } from "react-native-paper"
import { ServiceListItem } from "../../../../components/ServiceListItem"
import { CustomBottomSheet } from "@/components/ui/CustomBottomSheet"
import { useRef, useState } from "react"
import { BottomSheetModal } from "@gorhom/bottom-sheet"
import { NewService } from "../NewService"
import { ServiceType } from "../../container/Form"


export const AddServicesForm = () => {
  const [quantity, setQuantity] = useState(0)
  const bottomSheetRef = useRef<BottomSheetModal>(null)

  const onOpenBottomSheet = () => bottomSheetRef.current?.present()
  const onCloseBottomSheet = () => bottomSheetRef.current?.close()

  const snapPoints = ["60%"]

  const handleSum = () => {
    if (quantity <= 10) {
      setQuantity(quantity + 1)
    }
  }
  const handleSubtract = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1)
    }
  }

  return (
    <FormCardContainer title="Serviços inclusos" iconName="note-text-outline">
      <View>
        <ServiceListItem
          numberOfLines={1}
          serviceName="Design de interfaces"
          serviceDescription="Criação de wireframes e protótipos de alta fidelidade"
          editable
          onPress={() => onOpenBottomSheet()}
        />

        <Button
          onPress={onOpenBottomSheet}
          icon="plus"
          labelStyle={{ fontSize: 16 }}
          mode="outlined"
          buttonColor={theme.colors.gray[100]}
        >
          Adicionar serviço
        </Button>

        <CustomBottomSheet
          snapPoints={snapPoints}
          onClose={onCloseBottomSheet}
          ref={bottomSheetRef}
        >
          <NewService
            onClose={onCloseBottomSheet}
            handleSum={handleSum}
            handleSubtract={handleSubtract}
            quantity={quantity}
          />
        </CustomBottomSheet>
      </View>
    </FormCardContainer>
  )
}
