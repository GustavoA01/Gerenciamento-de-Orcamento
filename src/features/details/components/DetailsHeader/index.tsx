import { router } from "expo-router"
import { View } from "react-native"
import { IconButton, Text } from "react-native-paper"
import { styles } from "./styles"
import { StatusIndicator } from "@/components/StatusIndicator"
import { Status } from "@/utils/constants"

type DetailsHeaderProps = {
  name: string
  status: Status
}

export const DetailsHeader = ({ name, status }: DetailsHeaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <IconButton icon="arrow-left" onPress={() => router.back()} />
        <Text variant="titleLarge" style={styles.title}>
          {name}
        </Text>
      </View>

      <StatusIndicator status={status} />
    </View>
  )
}
