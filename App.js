import 'react-native-gesture-handler';  // ⚠️ MUST BE FIRST, BEFORE ANYTHING
import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { Provider } from "react-redux";  // IMPORT REDUX PROVIDER
import { store } from "./src/store/store";  // IMPORT STORE
import AuthProvider, { AuthContext } from "./src/context/AuthContext";
import AppDrawer from "./src/navigations/AppDrawer";
import LoginScreen from "./src/screens/LoginScreen";

// Composant pour la navigation conditionnelle
function RootNavigator() {
  const { user } = useContext(AuthContext);
  
  // Vous pouvez ajouter un loader ici si nécessaire
  // if (isLoading) {
  //   return (
  //     <View style={styles.loaderContainer}>
  //       <ActivityIndicator size="large" color="#007AFF" />
  //     </View>
  //   );
  // }

  return (
    <NavigationContainer>
      {user ? <AppDrawer /> : <LoginScreen />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>  {/* ENVELOPPEZ TOUT AVEC REDUX PROVIDER */}
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});