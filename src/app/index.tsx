import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";

export default function HomeScreen() {
  const tasks = useSelector((state: any) => state.tasks.tasks);
  const expenses = useSelector((state: any) => state.expenses.expenses);
  const notes = useSelector((state: any) => state.notes.notes);
  const user = useSelector((state: any) => state.user);

  const completedTasks = tasks.filter((task: any) => task.completed).length;
  const totalExpense = expenses.reduce(
    (total: number, expense: any) => total + Number(expense.amount),
    0
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Welcome, {user.name}</Text>
      <Text style={styles.subHeading}>Student Expense & Task Manager</Text>

      <View style={styles.cardRow}>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>{tasks.length}</Text>
          <Text style={styles.cardText}>Total Tasks</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardNumber}>{completedTasks}</Text>
          <Text style={styles.cardText}>Completed</Text>
        </View>
      </View>

      <View style={styles.cardRow}>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>Rs {totalExpense}</Text>
          <Text style={styles.cardText}>Total Expense</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardNumber}>{notes.length}</Text>
          <Text style={styles.cardText}>Notes</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <Link href="/tasks" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>View Tasks</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/add-task" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Add New Task</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/expenses" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>View Expenses</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/notes" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Open Notes</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/profile" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Profile Settings</Text>
        </TouchableOpacity>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f6f8",
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1f2937",
    marginTop: 10,
  },
  subHeading: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 20,
  },
  cardRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  cardNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2563eb",
  },
  cardText: {
    fontSize: 14,
    color: "#374151",
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 18,
    marginBottom: 12,
    color: "#1f2937",
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});