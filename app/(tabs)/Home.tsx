import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import movie from "@/app/movie";

interface move {
  id: number;
  title: string;
  year: string;
  image: string;
}

const Home = () => {
  // ✅ Add state for the input
  const [query, setQuery] = useState("");

  // ✅ Function to handle search
  const handleSearch = () => {
    if (query.trim() === "") return; // ignore empty input
    console.log("Searching for:", query); // replace this with API call or filter logic
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0A071E" }}>
      <View style={styles.container}>
        <TextInput
          placeholder="Search for movies..."
          placeholderTextColor="#aaa"
          value={query} // connect state
          onChangeText={setQuery} // update state when typing
          style={styles.input}
        />
        <TouchableOpacity style={styles.button} onPress={handleSearch}>
          <Text style={styles.buttonText}>Search Movies</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.cardbox}>
        <View>
          <FlatList
            data={movie}
            scrollEnabled={true} // VERY important!
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 220 }}
            keyExtractor={(item: move) => item.id.toString()}
            renderItem={({ item }: { item: move }) => (
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  flex: 1,
                  marginBottom: 25,
                }}
              >
                <View>
                  <Image
                    source={item.image}
                    style={{
                      width: 200,
                      height: 200,
                      borderRadius: 10,
                      // marginLeft: 10,
                      marginRight: 20,
                    }}
                    resizeMode="cover"
                  />
                </View>
                <View style={{ justifyContent: "center", gap: 22 }}>
                  <Text
                    style={{
                      fontSize: 24,
                      fontWeight: "300",
                      color: "white",
                    }}
                  >
                    {item.title}
                  </Text>
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: "100",
                      color: "white",
                    }}
                  >
                    {item.year}
                  </Text>
                  <TouchableOpacity
                    style={styles.viewdetails}
                  >
                    <Text style={styles.buttonText}>View Details</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    width: "90%",
    alignSelf: "center",
    marginTop: 60,
  },
  input: {
    backgroundColor: "#1F1B38",
    color: "white",
    paddingVertical: 18,
    paddingHorizontal: 15,
    borderRadius: 10,
    fontSize: 18,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#8A63FF",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "black",
    fontWeight: "900",
    fontSize: 18,
  },
  cardbox: {
    marginTop: 40,
    width: "90%",
    alignSelf: "center",
    backgroundColor: "transparent",
    padding: 10,
    display: "flex",
    alignItems: "center",
  },
  viewdetails: {
    backgroundColor: "#8A63FF",
    width: "60%",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
});
