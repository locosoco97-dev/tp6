import React, { useEffect } from "react";
import { View, FlatList, TouchableOpacity, Text } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { addTodo } from "../store/todosSlice";
import AppBar from "../components/AppBar";

export default function TodoListScreen({ navigation }) {
    const todos = useSelector(state => state.todos);
    const dispatch = useDispatch();

    useEffect(() => {
        // Ajouter des tâches initiales
        dispatch(addTodo({ id: 1, title: "Faire les courses" }));
        dispatch(addTodo({ id: 2, title: "Sortir le chien" }));
        dispatch(addTodo({ id: 3, title: "Coder une app RN" }));
    }, []);

    const handleAddNew = () => {
        const newId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
        dispatch(addTodo({ 
            id: newId, 
            title: `Nouvelle tâche ${newId}` 
        }));
    };

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <AppBar title="Mes tâches" />
            
            <TouchableOpacity
                onPress={handleAddNew}
                style={{
                    backgroundColor: "#007AFF",
                    padding: 15,
                    borderRadius: 8,
                    marginBottom: 20,
                    alignItems: "center"
                }}
            >
                <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
                    + Ajouter une tâche
                </Text>
            </TouchableOpacity>
            
            <FlatList
                data={todos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => navigation.navigate("Details", item)}
                        style={{
                            padding: 15,
                            marginBottom: 10,
                            backgroundColor: "#f8f8f8",
                            borderRadius: 8,
                            borderWidth: 1,
                            borderColor: "#e0e0e0"
                        }}
                    >
                        <Text style={{ fontSize: 16 }}>
                            {item.title}
                        </Text>
                        <Text style={{ fontSize: 12, color: "#666", marginTop: 5 }}>
                            ID: {item.id}
                        </Text>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={
                    <View style={{ alignItems: "center", marginTop: 50 }}>
                        <Text style={{ fontSize: 16, color: "#999" }}>
                            Aucune tâche pour le moment
                        </Text>
                    </View>
                }
            />
        </View>
    );
}