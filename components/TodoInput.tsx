import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import { useMutation } from "convex/react";
import Toast from "react-native-toast-message";
import * as Haptics from "expo-haptics";

const TodoInput = () => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  const [newTodo, setNewTodo] = useState("");

  const createNote = useMutation(api.notes.createNote);

  const handleAddTodo = async () => {
    if (!newTodo.trim()) return;

    try {
      await createNote({
        text: newTodo.trim(),
      });

      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      Toast.show({
        type: "success",
        text1: "Todo added",
      });

      setNewTodo("");
    } catch (error) {
      console.log("Error creating todo:", error);

      Toast.show({
        type: "error",
        text1: "Error creating todo",
      });
    }
  };

  return (
    <View style={homeStyles.inputSection}>
      <View style={homeStyles.inputWrapper}>
        <TextInput
          style={homeStyles.input}
          placeholder="What needs to be done?"
          value={newTodo}
          onChangeText={setNewTodo}
          onSubmitEditing={handleAddTodo}
          placeholderTextColor={colors.textMuted}
        />
        <TouchableOpacity
          onPress={handleAddTodo}
          activeOpacity={0.8}
          disabled={!newTodo.trim()}
        >
          <LinearGradient
            colors={
              newTodo.trim() ? colors.gradients.primary : colors.gradients.muted
            }
            style={[
              homeStyles.addButton,
              !newTodo.trim() && homeStyles.addButtonDisabled,
            ]}
          >
            <Ionicons name="add" size={24} color="#ffffff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TodoInput;
