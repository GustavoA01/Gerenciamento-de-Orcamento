import SafeAreaWrapper from "../../components/ui/SafeAreaWrapper"
import { Divider } from "react-native-paper"
import { FormHeader } from "@/features/budgetForm/components/FormHeader"
import { Form } from "@/features/budgetForm/container/Form"

const BudgetForm = () => {
  return (
    <SafeAreaWrapper>
      <FormHeader />
      <Divider />
      <Form />
    </SafeAreaWrapper>
  )
}

export default BudgetForm
