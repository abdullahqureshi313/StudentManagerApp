import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import TaskCard from "../components/TaskCard";
import { deleteTask, toggleTask } from "../redux/slices/taskSlice";

export default function TasksScreen() {
  const dispatch = useDispatch();
  const tasks = useSelector((state: any) => state.tasks.tasks);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.heading}>My Tasks</Text>
          <Text style={styles.subHeading}>Manage your study tasks</Text>
        </View>

        <Link href="/add-task" asChild>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </Link>
      </View>

      {tasks.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No tasks added yet</Text>
          <Text style={styles.emptyText}>
            Tap the Add button to create your first task.
          </Text>
        </View>
      ) : (
        tasks.map((task: any) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={() => dispatch(deleteTask(task.id))}
            onToggle={() => dispatch(toggleTask(task.id))}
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
  emptyBox: {
    backgroundColor: "#ffffff",
    padding: 25,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 30,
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