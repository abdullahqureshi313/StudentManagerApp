import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../redux/slices/userSlice";

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state.user);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const handleUpdateProfile = () => {
    dispatch(updateUser({ name, email }));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Profile Settings</Text>
      <Text style={styles.subHeading}>Manage student profile information</Text>

      <View style={styles.profileCard}>
        <Text style={styles.avatarText}>
          {user.name ? user.name.charAt(0).toUpperCase() : "S"}
        </Text>

        <Text style={styles.nameText}>{user.name}</Text>
        <Text style={styles.emailText}>{user.email}</Text>
      </View>

      <Text style={styles.label}>Student Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter student name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Email Address</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter email address"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdateProfile}>
        <Text style={styles.buttonText}>Update Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.homeButton} onPress={() => router.push("/")}>
        <Text style={styles.homeButtonText}>Back to Home</Text>
      </TouchableOpacity>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>About This App</Text>
        <Text style={styles.infoText}>
          This React Native app uses Redux for global state management and AsyncStorage
          for local data persistence. It helps students manage tasks, expenses, notes,
          and profile information in one mobile application.
        </Text>
      </View>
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
    marginBottom: 22,
  },
  profileCard: {
    backgroundColor: "#ffffff",
    padding: 22,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 24,
    elevation: 2,
  },
  avatarText: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    width: 70,
    height: 70,
    borderRadius: 35,
    textAlign: "center",
    lineHeight: 70,
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 12,
  },
  nameText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
  },
  emailText: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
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
    marginTop: 4,
    marginBottom: 12,
  },
  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  homeButton: {
    backgroundColor: "#111827",
    padding: 15,
    borderRadius: 12,
    marginBottom: 22,
  },
  homeButtonText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  infoBox: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 14,
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#4b5563",
    lineHeight: 21,
  },
});