import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ExpenseCard({ expense, onDelete }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.title}>{expense.title}</Text>
        <Text style={styles.category}>Category: {expense.category}</Text>
        <Text style={styles.date}>Date: {expense.date}</Text>
      </View>

      <View style={styles.rightBox}>
        <Text style={styles.amount}>Rs {expense.amount}</Text>

        <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
  },
  category: {
    fontSize: 14,
    color: "#4b5563",
    marginTop: 4,
  },
  date: {
    fontSize: 14,
    color: "#4b5563",
    marginTop: 4,
  },
  rightBox: {
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 8,
  },
  amount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563eb",
  },
  deleteButton: {
    backgroundColor: "#dc2626",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});