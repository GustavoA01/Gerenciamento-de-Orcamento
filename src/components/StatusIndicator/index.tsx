import { Text, View } from "react-native"
import { useAppTheme } from "@/themes"
import {
  getStatusBackgroundColor,
  getStatusIconColor,
  Status,
  statusLabel,
} from "../../utils/constants"
import { styles } from "./styles"

export const StatusIndicator = ({ status }: { status: Status }) => {
  const theme = useAppTheme()
  return (
    <View style={[styles.status, { backgroundColor: getStatusBackgroundColor(theme)[status] }]}>
      <View
        style={[
          styles.statusIndicator,
          { backgroundColor: getStatusIconColor(theme)[status] },
        ]}
      />
      <Text
        style={styles.statusText}
      >
        {statusLabel[status]}
      </Text>
    </View>
  )
}
