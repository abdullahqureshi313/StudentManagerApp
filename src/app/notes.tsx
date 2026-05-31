import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addNote, deleteNote } from "../redux/slices/noteSlice";

export default function NotesScreen() {
  const dispatch = useDispatch();
  const notes = useSelector((state: any) => state.notes.notes);

  const [noteText, setNoteText] = useState("");

  const handleAddNote = () => {
    if (!noteText) {
      Alert.alert("Missing Note", "Please write a note first.");
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      text: noteText,
      date: new Date().toLocaleDateString(),
    };

    dispatch(addNote(newNote));
    setNoteText("");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>My Notes</Text>
      <Text style={styles.subHeading}>Save quick academic notes</Text>

      <TextInput
        style={styles.input}
        placeholder="Write your note here..."
        value={noteText}
        onChangeText={setNoteText}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={handleAddNote}>
        <Text style={styles.buttonText}>Save Note</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Saved Notes</Text>

      {notes.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No notes added yet</Text>
          <Text style={styles.emptyText}>Your saved notes will appear here.</Text>
        </View>
      ) : (
        notes.map((note: any) => (
          <View key={note.id} style={styles.noteCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.noteText}>{note.text}</Text>
              <Text style={styles.noteDate}>Date: {note.date}</Text>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => dispatch(deleteNote(note.id))}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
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
  input: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 10,
    minHeight: 100,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    fontSize: 15,
    marginBottom: 14,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 12,
    marginBottom: 22,
  },
  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 12,
  },
  emptyBox: {
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 14,
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
  },
  emptyText: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 8,
    textAlign: "center",
  },
  noteCard: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    elevation: 2,
  },
  noteText: {
    fontSize: 16,
    color: "#1f2937",
    fontWeight: "600",
  },
  noteDate: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 6,
  },
  deleteButton: {
    backgroundColor: "#dc2626",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: "center",
  },
  deleteText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});