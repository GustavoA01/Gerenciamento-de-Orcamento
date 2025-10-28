import MaterialDesignIcons, {
  MaterialDesignIconsIconName,
} from "@react-native-vector-icons/material-design-icons"
import { View } from "react-native"
import { Card, Divider, Text } from "react-native-paper"
import { styles } from "./styles"
import { theme } from "@/themes"
import React from "react"

type FormCardContainerProps = {
  iconName: MaterialDesignIconsIconName
  title: string
  children: React.ReactNode
}

export const FormCardContainer = ({
  iconName,
  title,
  children,
}: FormCardContainerProps) => {
  return (
    <Card style={styles.container} elevation={0}>
      <View style={styles.content}>
        <MaterialDesignIcons
          name={iconName}
          size={24}
          color={theme.colors.primary}
        />
        <Text variant="bodyMedium">{title}</Text>
      </View>
      <Divider />

      <Card.Content>{children}</Card.Content>
    </Card>
  )
}
