import { View } from "react-native"
import { BudgetInfo } from "../components/BudgetInfo"
import { IncludedServices } from "../components/IncludedServices"
import { InvestmentArea } from "@/features/budgetForm/components/InvestmentArea"
import { Divider } from "react-native-paper"
import { ScrollView } from "react-native-gesture-handler"
import { DetailsFooter } from "../components/DetailsFooter"

export const BudgetDetails = () => {
  return (
    <ScrollView style={{ marginHorizontal: 16 }}>
      <BudgetInfo
        name="Soluções Tecnológicas"
        createdAt="22/08/2024"
        updatedAt="22/08/2024"
      />

      <IncludedServices />
      <InvestmentArea />

      <Divider />

      <DetailsFooter />
    </ScrollView>
  )
}
