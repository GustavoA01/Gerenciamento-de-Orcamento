import { theme } from "@/themes"
import { TouchableOpacity, View } from "react-native"
import { List, Text } from "react-native-paper"

type ListItemRightProps = {
  onPress?: () => void
  editable?: boolean
  price: string
  quantity: string
}

export const ListItemRight = ({ onPress, editable, price, quantity }: ListItemRightProps) => (
  <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
    <View>
      <Text>
        R$ <Text style={{ fontSize: 18, fontWeight: "bold" }}>{price}</Text>
      </Text>
      <Text style={{ alignSelf: "flex-end" }}>Qtd. {quantity}</Text>
    </View>

    {editable && (
      <TouchableOpacity onPress={onPress}>
        <List.Icon icon="pencil-outline" color={theme.colors.primary} />
      </TouchableOpacity>
    )}
  </View>
)
