import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  FlatList,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import Header from "./components/Header";
import NoteInput from "./components/NoteInput";
import NoteItem from "./components/NoteItem";
import ErrorBanner from "./components/ErrorBanner";
import EmptyState from "./components/EmptyState";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "./api/notes";

export default function App({ onLogout }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [renamingNote, setRenamingNote] = useState(null);
  const [renameText, setRenameText] = useState("");

  async function loadNotes() {
    setLoading(true);
    try {
      const data = await getNotes();
      setNotes(data);
      setError("");
    } catch (err) {
      setError("Cannot reach the server. Is it running?");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function handleAdd() {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const note = await createNote(title.trim());
      setNotes([...notes, note]);
      setTitle("");
      setError("");
    } catch (err) {
      setError("Cannot save the note. Try again.");
    }
    setSaving(false);
  }

  async function handleToggle(note) {
    try {
      const updated = await updateNote(note._id, { done: !note.done });
      setNotes(notes.map((n) => (n._id === updated._id ? updated : n)));
      setError("");
    } catch (err) {
      setError("Cannot update the note. Try again.");
    }
  }

  function openRename(note) {
    setRenamingNote(note);
    setRenameText(note.title);
  }

  async function handleSaveRename() {
    if (!renamingNote || !renameText.trim()) return;
    try {
      const updated = await updateNote(renamingNote._id, {
        title: renameText.trim(),
      });
      setNotes(notes.map((n) => (n._id === updated._id ? updated : n)));
      setRenamingNote(null);
      setRenameText("");
      setError("");
    } catch (err) {
      setError("Cannot rename the note. Try again.");
    }
  }

  async function handleDelete(note) {
    try {
      await deleteNote(note._id);
      setNotes(notes.filter((n) => n._id !== note._id));
      setError("");
    } catch (err) {
      setError("Cannot delete the note. Try again.");
    }
  }

  function confirmDelete(note) {
    Alert.alert("Delete note?", note.title, [
      { text: "Rename", onPress: () => openRename(note) },
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => handleDelete(note) },
    ]);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-gray-100">
        <StatusBar style="dark" />
        <Header count={notes.length} />
        <Text
          className="px-6 text-green-700 font-semibold self-start mb-2"
          onPress={onLogout}
        >
          Log out
        </Text>

        {error ? <ErrorBanner message={error} onRetry={loadNotes} /> : null}

        <NoteInput
          value={title}
          onChangeText={setTitle}
          onAdd={handleAdd}
          saving={saving}
        />

        {loading ? (
          <ActivityIndicator size="large" color="#16a34a" className="mt-8" />
        ) : null}

        <FlatList
          className="px-6"
          data={notes}
          keyExtractor={(item) => item._id}
          ListEmptyComponent={loading || error ? null : <EmptyState />}
          renderItem={({ item }) => (
            <NoteItem
              title={item.title}
              done={item.done}
              onPress={() => handleToggle(item)}
              onLongPress={() => confirmDelete(item)}
            />
          )}
          refreshing={false}
          onRefresh={loadNotes}
        />

        <Modal
          visible={!!renamingNote}
          transparent
          animationType="fade"
          onRequestClose={() => setRenamingNote(null)}
        >
          <View className="flex-1 bg-black/40 justify-center px-6">
            <View className="bg-white rounded-2xl p-5">
              <Text className="text-lg font-bold text-gray-900 mb-3">
                Rename note
              </Text>
              <TextInput
                className="border border-gray-300 rounded-xl px-4 py-3 text-base mb-4"
                value={renameText}
                onChangeText={setRenameText}
                placeholder="New title"
                autoFocus
              />
              <View className="flex-row justify-end gap-3">
                <Pressable
                  className="px-4 py-2 rounded-xl bg-gray-200"
                  onPress={() => setRenamingNote(null)}
                >
                  <Text className="text-gray-800 font-semibold">Cancel</Text>
                </Pressable>
                <Pressable
                  className="px-4 py-2 rounded-xl bg-green-600"
                  onPress={handleSaveRename}
                >
                  <Text className="text-white font-semibold">Save</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}