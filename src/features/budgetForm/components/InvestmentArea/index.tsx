import { FormCardContainer } from "@/components/ui/FormCardContainer"
import { View } from "react-native"
import { Divider, Text } from "react-native-paper"
import { styles } from "./styles"

export const InvestmentArea = () => {
  return (
    <FormCardContainer title="Investimento" iconName="credit-card-outline">
      <View style={styles.subtotal}>
        <Text>Subtotal</Text>

        <View style={styles.qtd}>
          <Text>8 itens</Text>
          <Text style={{ fontWeight: "bold" }}>R$ 1.200,00</Text>
        </View>
      </View>

      <View style={styles.subtotal}>
        <Text>Desconto</Text>
        <Text>-R$ 200,00</Text>
      </View>

      <Divider />
      <View style={[styles.subtotal]}>
        <Text style={{ alignSelf: "center" }}>Valor total</Text>

        <View>
          <Text
            style={{
              alignSelf: "flex-end",
              textDecorationLine: "line-through",
            }}
          >
            R$ 4.050,00
          </Text>
          <Text style={{ fontWeight: "bold", fontSize: 18 }}>R$ 1.000,00</Text>
        </View>
      </View>
    </FormCardContainer>
  )
}
