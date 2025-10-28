import { FormCardContainer } from "@/components/ui/FormCardContainer"
import { List } from "react-native-paper"
import { View } from "react-native"
import { styles } from "./styles"

type BudgetInfoProps = {
  name: string,
  createdAt: string,
  updatedAt: string
}

export const BudgetInfo = ({name,createdAt, updatedAt}: BudgetInfoProps) => {
  return (
    <FormCardContainer iconName="store" title="Desvenvolvimento">
      <List.Item
        title={name}
        titleStyle={styles.titleStyles}
        description="Soluções Tecnológicas"
        descriptionStyle={styles.descriptionStyles}
      />

      <View style={styles.dateContainer}>
        <List.Item
          title={createdAt}
          titleStyle={styles.titleStyles}
          description="12/08/2024"
          descriptionStyle={styles.descriptionStyles}
        />
        
        <List.Item
          title={updatedAt}
          titleStyle={styles.titleStyles}
          description="12/08/2024"
          descriptionStyle={styles.descriptionStyles}
        />
      </View>
    </FormCardContainer>
  )
}
