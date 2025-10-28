import { Status, statusLabel } from "@/utils/constants"
import { CustomBottomSheet } from "@/components/ui/CustomBottomSheet"
import { FormCardContainer } from "@/components/ui/FormCardContainer"
import { BottomSheetModal } from "@gorhom/bottom-sheet"
import { useRef } from "react"
import { View } from "react-native"
import { Button, List, Text } from "react-native-paper"
import { StatusSheetContent } from "./StatusSheetContent"

type StatusFormProps = {
  selectedStatus: Status
  setSelectedStatus: (status: Status) => void
}

export const StatusForm = ({
  selectedStatus,
  setSelectedStatus,
}: StatusFormProps) => {
  const snapPoints = ["30%"]
  const openBottomSheet = useRef<BottomSheetModal>(null)

  const handleOpenBottomSheet = () => {
    openBottomSheet.current?.present()
  }
  const handleCloseBottomSheet = () => openBottomSheet.current?.close()

  //Teste
  const openTestSheet = useRef<BottomSheetModal>(null)
  const shouldOpenTest = useRef(false)

  const handleCloseTestSheet = () => {
    openTestSheet.current?.close()
  }

  const handleOpenTestSheet = () => {
    shouldOpenTest.current = true
    handleCloseBottomSheet()
  }

  const handleSelectStatus = (status: Status) => {
    setSelectedStatus(status)
    handleCloseBottomSheet()
  }
  return (
    <View>
      <FormCardContainer iconName="bookmark-box-outline" title="Status">
        <View style={{ alignItems: "center", marginVertical: 16 }}>
          <Button
            icon="chevron-down"
            onPress={handleOpenBottomSheet}
            mode="outlined"
            style={{ width: 318, borderRadius: 30 }}
          >
            {statusLabel[selectedStatus]}
          </Button>

          <CustomBottomSheet
            ref={openBottomSheet}
            onClose={handleCloseBottomSheet}
            customSnapPoints={snapPoints}
            onDismiss={() => {
              if (shouldOpenTest.current) {
                openTestSheet.current?.present()
                shouldOpenTest.current = false
              }
            }}
          >
            <StatusSheetContent
              selectedStatus={selectedStatus}
              handleOpenTestSheet={handleOpenTestSheet}
              handleSelectStatus={handleSelectStatus}
            />
          </CustomBottomSheet>
        </View>
      </FormCardContainer>
      <CustomBottomSheet ref={openTestSheet} onClose={handleCloseTestSheet}>
        <Text>Teste</Text>
      </CustomBottomSheet>
    </View>
  )
}
