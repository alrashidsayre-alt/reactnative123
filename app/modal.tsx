import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, FlatList, Image, Modal, Text, View } from "react-native";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const router = useRouter();

  const DATA = [
    {
      id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
      title: 'First Item',
    },
    {
      id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
      title: 'Second Item',
    },
    {
      id: '58694a0f-3da1-471f-bd96-145571e29d72',
      title: 'Third Item',
    },
  ]
  type ItemProps = { title: string };

  const Item = ({ title }: ItemProps) => (
    <View>
      <Text>{title}</Text>
    </View>
  );
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f5f5f5" }}>
      <Button
        title="Show Modal"
        onPress={() => {
          setModalVisible(true);
          Alert.alert("Button Pressed", "You pressed the Show Modal button.");
        }}
        color="#007AFF"
      />
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
          Alert.alert("Modal closed", "You closed the modal.");
        }}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              padding: 20,
              borderRadius: 10,
              width: 250,
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 18, marginBottom: 16 }}>This is a modal</Text>
            <Button title="Close" onPress={() => {
              setModalVisible(false);
              Alert.alert("Modal closed", "You closed the modal.");
            }} />
          </View>
        </View>
      </Modal>
      <View style={{ width: "100%", alignItems: "center" }}>
        <SearchBar />
        <Text>This is home page</Text>
        <Button title="Go to Orders" onPress={() => router.push("/orders")} />
        <Image style={{ width: 50, height: 50 }}
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        />
        <FlatList
          data={DATA}
          renderItem={({ item }) => <Item title={item.title} />}
          keyExtractor={item => item.id}
        />
      </View>
    </View>
  );
};

export default Home;
