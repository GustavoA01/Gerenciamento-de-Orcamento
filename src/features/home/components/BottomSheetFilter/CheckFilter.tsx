import { View } from "react-native"
import { Checkbox } from "react-native-paper"
import { styles } from "./styles"
import { theme } from "@/themes"
import { Status } from "@/utils/constants"
import { StatusIndicator } from "@/components/StatusIndicator"

export const CheckFilter = ({status}: {status: Status}) => {
  return (
    <View style={styles.filterItem}>
      <Checkbox status="unchecked" uncheckedColor={theme.colors.gray[400]} />
      <StatusIndicator status={status} />
    </View>
  )
}
