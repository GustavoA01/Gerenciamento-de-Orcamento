import { theme } from "@/themes"
import { Control, Controller, FieldValues } from "react-hook-form"
import { TouchableOpacity, View } from "react-native"
import { IconButton, Searchbar } from "react-native-paper"
import { styles } from "./styles"

type FiltersProps = {
  control: Control<FieldValues, any, FieldValues>
  onPress: () => void
}

export const Filters = ({ control, onPress }: FiltersProps) => {
  return (
    <View style={styles.container}>
      <Controller
        name="search"
        control={control}
        render={({ field }) => (
          <Searchbar
            placeholder="Título ou cliente"
            style={styles.searchBar}
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      <TouchableOpacity activeOpacity={0.5}>
        <IconButton
          icon="tune-variant"
          iconColor={theme.colors.primary}
          containerColor={theme.colors.gray[100]}
          mode="outlined"
          style={{ borderColor: theme.colors.gray[300], borderWidth: 1 }}
          size={28}
          onPress={onPress}
        />
      </TouchableOpacity>
    </View>
  )
}
