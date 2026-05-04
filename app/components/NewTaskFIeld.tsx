import { View, TextInput, TouchableOpacity, Text } from "react-native";

const NewTaskField = ({ currentText, updateText, handleSubmit }) => {
  return (
    <View className="flex-row items-center space-x-3 mb-6">
      <View className="flex-1 bg-gray-100 rounded-2xl px-4 py-1 border border-gray-200">
        <TextInput
          value={currentText}
          onChangeText={updateText}
          placeholder="What needs to be done?"
          placeholderTextColor="#9ca3af"
          className="h-12 text-gray-800 text-base"
        />
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        activeOpacity={0.8}
        className="bg-indigo-600 h-12 w-12 items-center justify-center rounded-2xl shadow-md"
      >
        <Text className="text-white text-2xl font-light">+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default NewTaskField;