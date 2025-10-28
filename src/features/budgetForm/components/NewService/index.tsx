import { theme } from "@/themes"
import { View } from "react-native"
import { Button, Divider, IconButton, Text } from "react-native-paper"
import { styles } from "./styles"
import { Input } from "@/components/ui/Input"
import { ServiceType } from "../../container/Form"

type NewServiceProps = {
  onClose: () => void
  handleSum: () => void
  handleSubtract: () => void
  quantity: number
}

export const NewService = ({
  onClose,
  handleSum,
  handleSubtract,
  quantity,
}: NewServiceProps) => {
  return (
    <View>
      <View style={styles.bottomSheetHeader}>
        <Text variant="titleMedium">Serviço</Text>
        <IconButton
          icon="close"
          iconColor={theme.colors.primary}
          onPress={onClose}
        />
      </View>
      <Divider style={{ marginBottom: 16 }} />

      <Input style={styles.nameInput} label="Nome do serviço" />

      <Input
        style={styles.descriptionInput}
        placeholder="Descrição do serviço"
        multiline={true}
        numberOfLines={6}
      />

      <View style={{ flexDirection: "row", gap: 8 }}>
        <Input label="Preço" placeholder="R$" style={{ width: "55%" }} />

        <View style={styles.quantityContainer}>
          <IconButton
            icon="minus"
            iconColor={theme.colors.primary}
            onPress={handleSubtract}
          />
          <Text variant="titleLarge">{quantity}</Text>
          <IconButton
            icon="plus"
            iconColor={theme.colors.primary}
            onPress={handleSum}
          />
        </View>
      </View>

      <Divider style={{ marginVertical: 16 }} />

      <View style={styles.footer}>
        <IconButton
          size={40}
          icon="delete-outline"
          mode="outlined"
          iconColor={theme.colors.danger.base}
        />

        <Button contentStyle={{ height: 50 }} icon="check" mode="contained">
          Salvar
        </Button>
      </View>
    </View>
  )
}
