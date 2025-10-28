import { theme } from "@/themes"
import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    marginBottom: 24,
    flexDirection: "row",
  },
  searchBar: {
    width: "85%",
    backgroundColor: theme.colors.gray[100],
    borderColor: theme.colors.gray[300],
    borderWidth: 1,
  },
})
