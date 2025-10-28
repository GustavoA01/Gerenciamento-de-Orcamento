import { theme } from "@/themes"
import { View } from "react-native"
import { IconButton, Divider, Text, Checkbox } from "react-native-paper"
import { styles } from "./styles"
import { CheckFilter } from "./CheckFilter"

type BottomSheetFilterProps = {
  onClose: () => void
}

const statusList = ["approved", "denied", "sent", "sketch"] as const

export const BottomSheetFilter = ({ onClose }: BottomSheetFilterProps) => {
  return (
    <View>
      <View style={styles.header}>
        <Text variant="titleMedium">Filtrar e ordenar</Text>

        <IconButton
          iconColor={theme.colors?.primary}
          icon="close"
          size={24}
          onPress={onClose}
        />
      </View>
      <Divider />

      <View style={styles.status}>
        <Text>Status</Text>

        <View style={styles.filters}>
          {statusList.map(status => (
            <CheckFilter key={status} status={status} />
          ))}
        </View>
      </View>
    </View>
  )
}
