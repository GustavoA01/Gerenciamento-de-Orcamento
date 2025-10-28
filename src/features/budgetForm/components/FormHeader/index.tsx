import { View } from "react-native"
import { IconButton, Text } from "react-native-paper"
import { router } from "expo-router"
import { styles } from "./styles"

export const FormHeader = () => {
  return (
    <View style={styles.container}>
      <IconButton
        icon="arrow-left"
        onPress={() => router.back()}
        iconColor="black"
      />
      <Text variant="titleLarge" style={styles.title}>Orçamento</Text>
    </View>
  )
}
