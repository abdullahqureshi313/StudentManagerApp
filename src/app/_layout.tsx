import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "../redux/store";
import { setTasks } from "../redux/slices/taskSlice";
import { setExpenses } from "../redux/slices/expenseSlice";
import { setNotes } from "../redux/slices/noteSlice";
import { loadData, saveData } from "../storage/asyncStorage";

function StorageManager({ children }: any) {
  const dispatch = useDispatch();

  const tasks = useSelector((state: any) => state.tasks.tasks);
  const expenses = useSelector((state: any) => state.expenses.expenses);
  const notes = useSelector((state: any) => state.notes.notes);

  const [loading, setLoading] = useState(true);
  const [dataLoaded, setDataLoaded] = useState(false);

  useEffect(() => {
    const loadSavedData = async () => {
      const savedTasks = await loadData("tasks");
      const savedExpenses = await loadData("expenses");
      const savedNotes = await loadData("notes");

      if (savedTasks) {
        dispatch(setTasks(savedTasks));
      }

      if (savedExpenses) {
        dispatch(setExpenses(savedExpenses));
      }

      if (savedNotes) {
        dispatch(setNotes(savedNotes));
      }

      setDataLoaded(true);
      setLoading(false);
    };

    loadSavedData();
  }, []);

  useEffect(() => {
    if (dataLoaded) {
      saveData("tasks", tasks);
    }
  }, [tasks, dataLoaded]);

  useEffect(() => {
    if (dataLoaded) {
      saveData("expenses", expenses);
    }
  }, [expenses, dataLoaded]);

  useEffect(() => {
    if (dataLoaded) {
      saveData("notes", notes);
    }
  }, [notes, dataLoaded]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f4f6f8",
        }}
      >
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return children;
}

function AppStack() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#2563eb",
        },
        headerTintColor: "#ffffff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        contentStyle: {
          backgroundColor: "#f4f6f8",
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Student Manager",
        }}
      />

      <Stack.Screen
        name="tasks"
        options={{
          title: "Tasks",
        }}
      />

      <Stack.Screen
        name="add-task"
        options={{
          title: "Add Task",
        }}
      />

      <Stack.Screen
        name="expenses"
        options={{
          title: "Expenses",
        }}
      />

      <Stack.Screen
        name="add-expense"
        options={{
          title: "Add Expense",
        }}
      />

      <Stack.Screen
        name="notes"
        options={{
          title: "Notes",
        }}
      />

      <Stack.Screen
        name="profile"
        options={{
          title: "Profile",
        }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <StorageManager>
        <AppStack />
      </StorageManager>
    </Provider>
  );
}