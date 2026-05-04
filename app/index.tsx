import { FlatList, View, SafeAreaView, StatusBar } from "react-native";
import useTasks from "../hooks/useTasks";

// Updated imports to match your new filenames
import NewTaskField from "./components/NewTaskFIeld";
import Dashboard from "./components/Dashboard";
import ControlButtons from "./components/ControlButton";
import TodoCard from "./components/TodoCard";
import EmptyState from "./components/EmptyState";

// Cleaned up Type definition
interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export default function HomeScreen() {
  const {
    tasks,
    input,
    setInput,
    addTask,
    toggleTask,
    deleteTask,
    markAllComplete,
    deleteCompleted,
    total,
    completed,
    pending,
  } = useTasks();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <StatusBar barStyle="dark-content" />
      
      <View className="flex-1 px-5 pt-6">
        {/* Updated with new prop names: currentText, updateText, handleSubmit */}
        <NewTaskField 
          currentText={input} 
          updateText={setInput} 
          handleSubmit={addTask} 
        />

        {/* Updated with new prop names: allTasks, finished, active */}
        <Dashboard 
          allTasks={total} 
          finished={completed} 
          active={pending} 
        />

        {/* Updated with new prop names: checkAll, purgeDone */}
        <ControlButtons
          checkAll={markAllComplete}
          purgeDone={deleteCompleted}
        />

        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <FlatList<TodoItem>
            data={tasks}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              /* Updated with new prop names: data, handleCheck, removeTask */
              <TodoCard
                data={item}
                handleCheck={toggleTask}
                removeTask={deleteTask}
              />
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}