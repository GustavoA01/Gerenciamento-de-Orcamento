import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    gap: 8,
  },
  description: {
    width: "60%",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },

  title: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#222",
    marginBottom: 2,
  },

  subtitle: {
    color: "#888",
    fontSize: 13,
  },

  valueRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  value: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#222",
  },
})
