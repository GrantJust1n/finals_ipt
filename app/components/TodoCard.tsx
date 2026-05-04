const TodoCard = ({ data, handleCheck, removeTask }) => {
  const { id, text, completed } = data; // Destructuring for cleaner look

  return (
    <View className="flex-row items-center justify-between p-4 bg-slate-50 mb-3 rounded-lg border border-gray-100">
      <TouchableOpacity onPress={() => handleCheck(id)} className="flex-1">
        <Text className={`${completed ? "line-through text-gray-300" : "text-black"} font-medium`}>
          {text}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => removeTask(id)} className="ml-2">
        <Text className="text-rose-600 font-bold">Remove</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoCard;