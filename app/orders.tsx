import { FlatList, Text, View } from "react-native";
// import SearchBar from "../components/SearchBar";

const items = [
  { id: "1", label: "Item One: Terrablade" },
  { id: "2", label: "Item Two: Zenith" },
  { id: "3", label: "Item Three: DrexylBayot" },
];

const Order = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 12 }}>Orders</Text>
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 8, marginVertical: 4, backgroundColor: '#f5f5f5', borderRadius: 6, width: 200 }}>
            <Text style={{ textAlign: "center" }}>{item.label}</Text>
          </View>
        )}
        scrollEnabled={false}
      />
    </View>
  );
};

export default Order;
