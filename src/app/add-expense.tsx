import { router } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";
import { useDispatch } from "react-redux";
import { addExpense } from "../redux/slices/expenseSlice";

export default function AddExpenseScreen() {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const handleAddExpense = () => {
    if (!title || !amount || !category || !date) {
      Alert.alert("Missing Information", "Please fill all expense fields.");
      return;
    }

    if (isNaN(Number(amount))) {
      Alert.alert("Invalid Amount", "Please enter a valid number.");
      return;
    }

    const newExpense = {
      id: Date.now().toString(),
      title,
      amount,
      category,
      date,
    };

    dispatch(addExpense(newExpense));

    setTitle("");
    setAmount("");
    setCategory("");
    setDate("");

    router.push("/expenses");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Add Expense</Text>
      <Text style={styles.subHeading}>Record your daily student expense</Text>

      <Text style={styles.label}>Expense Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Lunch"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Amount</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: 300"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Category</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Food"
        value={category}
        onChangeText={setCategory}
      />

      <Text style={styles.label}>Date</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: 10/06/2026"
        value={date}
        onChangeText={setDate}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddExpense}>
        <Text style={styles.buttonText}>Save Expense</Text>
      </TouchableOpacity>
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
  },
  subHeading: {
    fontSize: 15,
    color: "#6b7280",
    marginTop: 4,
    marginBottom: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    fontSize: 15,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
});