import { View } from "react-native"
import { Button, IconButton } from "react-native-paper"
import { styles } from "./styles"
import { theme } from "@/themes"

export const DetailsFooter = () => {
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row" }}>
        <IconButton
          mode="outlined"
          size={33}
          background={theme.colors.gray[300]}
          iconColor={theme.colors.danger.base}
          icon="delete-outline"
        />
        
        <IconButton
          mode="outlined"
          size={33}
          background={theme.colors.gray[300]}
          iconColor={theme.colors.primary}
          icon="content-copy"
        />

        <IconButton
          mode="outlined"
          size={33}
          background={theme.colors.gray[300]}
          iconColor={theme.colors.primary}
          icon="pencil-outline"
        />
      </View>

      <Button icon="share" mode="contained">
        Compartilhar
      </Button>
    </View>
  )
}
