import React, { useState } from "react";
import { View, Text, TextInput, Button, TouchableOpacity, Alert } from "react-native";
import { useDispatch } from "react-redux";
import { removeTodo, updateTodo } from "../store/todosSlice";
import AppBar from "../components/AppBar";

export default function TodoDetailsScreen({ route, navigation }) {
    const { id, title: initialTitle } = route.params;
    const dispatch = useDispatch();
    const [title, setTitle] = useState(initialTitle);
    const [isEditing, setIsEditing] = useState(false);

    const handleDelete = () => {
        Alert.alert(
            "Supprimer la tâche",
            "Êtes-vous sûr de vouloir supprimer cette tâche ?",
            [
                { text: "Annuler", style: "cancel" },
                { 
                    text: "Supprimer", 
                    style: "destructive",
                    onPress: () => {
                        dispatch(removeTodo(id));
                        navigation.goBack();
                    }
                }
            ]
        );
    };

    const handleSave = () => {
        if (title.trim()) {
            dispatch(updateTodo({ id, title }));
            setIsEditing(false);
            Alert.alert("Succès", "Tâche mise à jour avec succès");
        }
    };

    return (
        <View style={{ flex: 1 }}>
            <AppBar 
                title="Détails de la tâche" 
                showBackButton={true}
                onBackPress={() => navigation.goBack()}
            />
            
            <View style={{ padding: 20 }}>
                <View style={{ marginBottom: 20 }}>
                    <Text style={{ fontSize: 16, marginBottom: 8, color: "#666" }}>
                        ID de la tâche
                    </Text>
                    <Text style={{ 
                        fontSize: 18, 
                        fontWeight: "bold",
                        backgroundColor: "#f0f0f0",
                        padding: 12,
                        borderRadius: 8
                    }}>
                        {id}
                    </Text>
                </View>

                <View style={{ marginBottom: 20 }}>
                    <Text style={{ fontSize: 16, marginBottom: 8, color: "#666" }}>
                        Titre de la tâche
                    </Text>
                    {isEditing ? (
                        <TextInput
                            value={title}
                            onChangeText={setTitle}
                            style={{
                                fontSize: 18,
                                borderWidth: 1,
                                borderColor: "#007AFF",
                                padding: 12,
                                borderRadius: 8,
                                backgroundColor: "white"
                            }}
                            autoFocus={true}
                        />
                    ) : (
                        <Text style={{ 
                            fontSize: 18, 
                            fontWeight: "bold",
                            backgroundColor: "#f0f0f0",
                            padding: 12,
                            borderRadius: 8
                        }}>
                            {title}
                        </Text>
                    )}
                </View>

                <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20 }}>
                    {isEditing ? (
                        <>
                            <TouchableOpacity
                                onPress={() => {
                                    setTitle(initialTitle);
                                    setIsEditing(false);
                                }}
                                style={{
                                    backgroundColor: "#8E8E93",
                                    padding: 15,
                                    borderRadius: 8,
                                    flex: 1,
                                    marginRight: 10
                                }}
                            >
                                <Text style={{ color: "white", textAlign: "center", fontWeight: "bold" }}>
                                    Annuler
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleSave}
                                style={{
                                    backgroundColor: "#34C759",
                                    padding: 15,
                                    borderRadius: 8,
                                    flex: 1,
                                    marginLeft: 10
                                }}
                            >
                                <Text style={{ color: "white", textAlign: "center", fontWeight: "bold" }}>
                                    Enregistrer
                                </Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <>
                            <TouchableOpacity
                                onPress={() => setIsEditing(true)}
                                style={{
                                    backgroundColor: "#007AFF",
                                    padding: 15,
                                    borderRadius: 8,
                                    flex: 1,
                                    marginRight: 10
                                }}
                            >
                                <Text style={{ color: "white", textAlign: "center", fontWeight: "bold" }}>
                                    Modifier
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleDelete}
                                style={{
                                    backgroundColor: "#FF3B30",
                                    padding: 15,
                                    borderRadius: 8,
                                    flex: 1,
                                    marginLeft: 10
                                }}
                            >
                                <Text style={{ color: "white", textAlign: "center", fontWeight: "bold" }}>
                                    Supprimer
                                </Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </View>
        </View>
    );
}