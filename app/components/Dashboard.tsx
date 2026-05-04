import { View, Text } from "react-native";


const Dashboard = ({ allTasks, finished, active }) => {
  return (
    <View className="flex-row justify-between mb-6 gap-x-2">
      {/* Total Card */}
      <View className="flex-1 p-4 bg-indigo-50 rounded-2xl items-center border border-indigo-100">
        <Text className="text-xs text-indigo-600 font-bold uppercase mb-1">Total</Text>
        <Text className="text-xl font-black text-indigo-900">{allTasks}</Text>
      </View>

      {/* Completed Card */}
      <View className="flex-1 p-4 bg-emerald-50 rounded-2xl items-center border border-emerald-100">
        <Text className="text-xs text-emerald-600 font-bold uppercase mb-1">Done</Text>
        <Text className="text-xl font-black text-emerald-900">{finished}</Text>
      </View>

      {/* Pending Card */}
      <View className="flex-1 p-4 bg-amber-50 rounded-2xl items-center border border-amber-100">
        <Text className="text-xs text-amber-600 font-bold uppercase mb-1">Left</Text>
        <Text className="text-xl font-black text-amber-900">{active}</Text>
      </View>
    </View>
  );
};

export default Dashboard;