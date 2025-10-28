import { View } from "react-native"
import { Divider } from "react-native-paper"
import SafeAreaWrapper from "@/components/ui/SafeAreaWrapper"
import { useForm } from "react-hook-form"
import { BudgetCard } from "@/components/BudgetCard"
import { HomeHeader } from "@/features/home/components/HomeHeader"
import { BottomSheetModal } from "@gorhom/bottom-sheet"
import { useRef } from "react"
import { CustomBottomSheet } from "@/components/ui/CustomBottomSheet"
import { Filters } from "@/features/home/components/Filters"
import { BottomSheetFilter } from "@/features/home/components/BottomSheetFilter"

const Home = () => {
  const bottomSheetRef = useRef<BottomSheetModal>(null)
  const { control } = useForm()

  const handleCloseAction = () => bottomSheetRef.current?.close()
  const handleOpenPress = () => bottomSheetRef.current?.present()

  return (
    <SafeAreaWrapper>
      <View
        style={{
          paddingHorizontal: 16,
        }}
      >
        <HomeHeader />
        <Divider />
        <Filters control={control} onPress={handleOpenPress} />
        <BudgetCard id="123" />
      </View>

      <CustomBottomSheet ref={bottomSheetRef} onClose={handleCloseAction}>
       <BottomSheetFilter onClose={handleCloseAction} />
      </CustomBottomSheet>
    </SafeAreaWrapper>
  )
}

export default Home
