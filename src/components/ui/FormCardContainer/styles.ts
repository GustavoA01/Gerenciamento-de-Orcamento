import { theme } from "@/themes"
import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: theme.colors.gray[300],
    borderRadius: 12,
    shadowColor: "transparent",
  },

  icon: {
    marginRight: 8,
  },

  content: {
    padding: 16,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
})
