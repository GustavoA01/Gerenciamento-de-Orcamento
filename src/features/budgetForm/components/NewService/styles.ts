import { theme } from "@/themes";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  bottomSheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  descriptionInput: {
    marginVertical: 8,
    height:200,
  },

  nameInput: {
    marginVertical: 8,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: theme.colors.gray[300],
    backgroundColor: theme.colors.gray[100],
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },

  footer: {
    flexDirection: 'row',
    marginHorizontal: 'auto',
    gap: 16,
    alignItems: 'center'
  }
})