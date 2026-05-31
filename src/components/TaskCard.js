import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TaskCard({ task, onDelete, onToggle }) {
  return (
    <View style={styles.card}>
      <View style={styles.textBox}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.subject}>Subject: {task.subject}</Text>
        <Text style={styles.date}>Due Date: {task.dueDate}</Text>
        <Text style={task.completed ? styles.completed : styles.pending}>
          {task.completed ? "Completed" : "Pending"}
        </Text>
      </View>

      <View style={styles.buttonBox}>
        <TouchableOpacity style={styles.completeButton} onPress={onToggle}>
          <Text style={styles.buttonText}>
            {task.completed ? "Undo" : "Done"}
          </Text>
        </TouchableOpacity>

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
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  textBox: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
  },
  subject: {
    fontSize: 14,
    color: "#4b5563",
    marginTop: 4,
  },
  date: {
    fontSize: 14,
    color: "#4b5563",
    marginTop: 4,
  },
  completed: {
    fontSize: 14,
    color: "green",
    fontWeight: "bold",
    marginTop: 6,
  },
  pending: {
    fontSize: 14,
    color: "#f59e0b",
    fontWeight: "bold",
    marginTop: 6,
  },
  buttonBox: {
    justifyContent: "center",
    gap: 8,
  },
  completeButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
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
    textAlign: "center",
  },
});