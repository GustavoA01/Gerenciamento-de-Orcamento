import { Text, View } from "react-native"
import { Button } from "react-native-paper"
import { router } from "expo-router"
import { styles } from "./styles"

export const HomeHeader = () => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Orçamentos</Text>
        <Text style={styles.description}>Você tem 1 item em rascunho</Text>
      </View>

      <Button
        onPress={() => router.push("/budget-form")}
        icon={"plus"}
        mode="contained"
      >
        Novo
      </Button>
    </View>
  )
}
