import { View, TouchableOpacity, Text } from "react-native";
const ControlButton = ({ checkAll, purgeDone }) => {
  return (
    <View className="flex-row gap-x-3 mb-6 px-1"> 
      <TouchableOpacity
        onPress={checkAll}
        activeOpacity={0.7}
        className="flex-1 bg-emerald-600 py-3 rounded-xl items-center shadow-sm"
      >
        <Text className="text-white font-semibold tracking-wide">
          Complete All
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={purgeDone}
        activeOpacity={0.7}
        className="flex-1 bg-rose-50 py-3 rounded-xl items-center border border-rose-100"
      >
        <Text className="text-rose-600 font-semibold tracking-wide">
          Clear History
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ControlButton;