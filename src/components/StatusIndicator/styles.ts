import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  status: {
    backgroundColor: "#D1FADF",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  statusText: {
    fontWeight: "bold",
    fontSize: 13,
  },

  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 8,
    marginRight: 6,
  },
})
