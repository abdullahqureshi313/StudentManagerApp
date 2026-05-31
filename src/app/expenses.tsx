import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import ExpenseCard from "../components/ExpenseCard";
import { deleteExpense } from "../redux/slices/expenseSlice";

export default function ExpensesScreen() {
  const dispatch = useDispatch();
  const expenses = useSelector((state: any) => state.expenses.expenses);

  const totalExpense = expenses.reduce(
    (total: number, expense: any) => total + Number(expense.amount),
    0
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.heading}>My Expenses</Text>
          <Text style={styles.subHeading}>Track your student spending</Text>
        </View>

        <Link href="/add-expense" asChild>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Expense</Text>
        <Text style={styles.totalAmount}>Rs {totalExpense}</Text>
      </View>

      {expenses.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No expenses added yet</Text>
          <Text style={styles.emptyText}>
            Tap the Add button to record your first expense.
          </Text>
        </View>
      ) : (
        expenses.map((expense: any) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
            onDelete={() => dispatch(deleteExpense(expense.id))}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f6f8",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1f2937",
  },
  subHeading: {
    fontSize: 15,
    color: "#6b7280",
    marginTop: 4,
  },
  addButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  addButtonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  totalCard: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 14,
    marginBottom: 18,
    elevation: 2,
  },
  totalLabel: {
    fontSize: 15,
    color: "#6b7280",
  },
  totalAmount: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2563eb",
    marginTop: 6,
  },
  emptyBox: {
    backgroundColor: "#ffffff",
    padding: 25,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
  },
  emptyText: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 8,
  },
});