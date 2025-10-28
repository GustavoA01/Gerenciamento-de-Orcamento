import { Card, Text } from "react-native-paper"
import { TouchableOpacity, View } from "react-native"
import { styles } from "./styles"
import { router } from "expo-router"
import { StatusIndicator } from "../StatusIndicator"

export const BudgetCard = ({id}:{id:string}) => {
  return (
    <Card style={styles.container}>
      <TouchableOpacity activeOpacity={0.6} onPress={()=> router.push(`/details/${id}`)}>
        <View style={styles.header}>
          <View style={styles.description}>
            <Text style={styles.title}>
              Desenvolvimento de aplicativo de loja online
            </Text>
          </View>
          <StatusIndicator status="approved" />
        </View>
        <View style={styles.valueRow}>
          <Text style={styles.subtitle}>Soluções Tecnológicas Beta</Text>
          <Text style={styles.value}>R$ 22.300,00</Text>
        </View>
      </TouchableOpacity>
    </Card>
  )
}
