import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Button,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import SearchBar from "../components/SearchBar";

// List of items for FlatList
const items = [
  { id: "1", label: "Item One" },
  { id: "2", label: "Item Two" },
  { id: "3", label: "Item Three" },
];

// Home screen component
const Home = () => {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScrollView contentContainerStyle={{ alignItems: "center", padding: 20 }}>
      {/* Title */}
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 12 }}>Home Screen</Text>

      {/* Modal and Modal Button will be placed below Go to Orders */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
          Alert.alert("Modal closed", "You closed the modal.");
        }}
      >
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.3)" }}>
          <View style={{ backgroundColor: "white", padding: 20, borderRadius: 10, width: 250, alignItems: "center" }}>
            <Text style={{ fontSize: 18, marginBottom: 16 }}>This is a modal</Text>
            <Button title="Close" onPress={() => {
              setModalVisible(false);
              Alert.alert("Modal closed", "You closed the modal.");
            }} />
          </View>
        </View>
      </Modal>

      {/* Image */}
      <Image
        source={{ uri: "https://image2url.com/r2/default/images/1772287238848-89ac7313-ab6a-48e3-8b56-4696771969a6.jpg" }}
        style={{ width: 200, height: 140, borderRadius: 10, marginVertical: 12 }}
        resizeMode="cover"
      />

      {/* Search Bar */}
      <View style={{ width: 200, alignItems: "center", marginBottom: 12 }}>
        <SearchBar />
      </View>

      {/* List of items removed from Home screen */}

      {/* Input section */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ width: 200, alignItems: "center", marginBottom: 12 }}
      >
        <View style={{ width: "100%" }}>
          <TextInput
            style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 8, marginBottom: 8 }}
            placeholder="Type something..."
            value={inputValue}
            onChangeText={setInputValue}
          />
        </View>
      </KeyboardAvoidingView>

      {/* Orders navigation button */}
      <TouchableOpacity
        style={{ backgroundColor: "#007AFF", padding: 10, borderRadius: 8, width: 200, marginBottom: 12 }}
        onPress={() => router.push("/orders")}
      >
        <Text style={{ color: "#fff", fontWeight: "bold", textAlign: "center" }}>Go to Orders</Text>
      </TouchableOpacity>

      {/* Show Modal button below Go to Orders */}
      <Button
        title="Show Modal"
        onPress={() => {
          setModalVisible(true);
          Alert.alert("Button Pressed", "You pressed the Show Modal button.");
        }}
        color="#007AFF"
      />
    </ScrollView>
  );
};

export default Home;
