import { Status, statusLabel } from "@/utils/constants"
import { theme } from "@/themes"
import { View } from "react-native"
import { Button, List, Text } from "react-native-paper"

const status = ["approved", "denied", "sent", "sketch"] as const

const statusIcon = {
  approved: "check-circle-outline",
  denied: "close-circle-outline",
  sent: "send-circle-outline",
  sketch: "file-document-outline",
}

type StatusSheetContentProps = {
  handleSelectStatus: (status: Status) => void
  selectedStatus: Status
  handleOpenTestSheet: () => void
}

export const StatusSheetContent = ({
  handleSelectStatus,
  selectedStatus,
  handleOpenTestSheet,
}: StatusSheetContentProps) => {
  return (
    <>
      <View>
        <Text variant="titleMedium">Status</Text>

        {status.map((status) => (
          <List.Item
            key={status}
            title={statusLabel[status]}
            onPress={() => handleSelectStatus(status)}
            left={(props) => <List.Icon {...props} icon={statusIcon[status]} />}
            right={(props) =>
              status === selectedStatus ? (
                <List.Icon
                  {...props}
                  icon="check"
                  color={theme.colors.primary}
                />
              ) : null
            }
            titleStyle={{
              fontWeight: status === selectedStatus ? "bold" : "normal",
            }}
          />
        ))}
      </View>

      <Button onPress={handleOpenTestSheet}>Abrir</Button>
    </>
  )
}
