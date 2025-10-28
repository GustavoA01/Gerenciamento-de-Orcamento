import SafeAreaWrapper from "@/components/ui/SafeAreaWrapper"
import { DetailsHeader } from "@/features/details/components/DetailsHeader"
import { BudgetDetails } from "@/features/details/container/BudgetDetails"
import { useLocalSearchParams } from "expo-router"
import { View } from "react-native"
import { Divider, Text } from "react-native-paper"

const Details = () => {
  const { id } = useLocalSearchParams()
  
  return (
    <SafeAreaWrapper>
      <DetailsHeader status="approved" name="Serviço" />
      <Divider />
      
      <BudgetDetails/>
    </SafeAreaWrapper>
  )
}

export default Details
