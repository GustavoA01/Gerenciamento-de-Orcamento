import { List } from "react-native-paper"
import { ListItemRight } from "./RightListItem"

type ServiceListItemProps = {
  serviceName:string
  serviceDescription:string
  numberOfLines:number
  onPress?: () => void
  editable?: boolean
}

export const ServiceListItem = ({
  serviceName,
  serviceDescription,
  onPress,
  editable,
  numberOfLines
}: ServiceListItemProps) => {
  return (
    <List.Item
      titleStyle={{ fontWeight: "bold" }}
      titleNumberOfLines={1}
      title={serviceName}
      description={serviceDescription}
      descriptionNumberOfLines={numberOfLines}
      right={() => (
        <ListItemRight
          price="100,00"
          quantity="1"
          editable={editable}
          onPress={onPress}
        />
      )}
    />
  )
}
