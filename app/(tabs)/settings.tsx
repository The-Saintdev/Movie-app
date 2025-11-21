import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Linking } from "react-native";


const openWhatsapp = async () => {
  const phone = "2348083918399"; // <-- Your number in full format!
  const message = "Hello, I need help with the app!";

  const deepLink = `whatsapp://send?phone=${phone}&text=${encodeURIComponent(
    message
  )}`;
  const webLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  const canOpen = await Linking.canOpenURL(deepLink);

  if (canOpen) {
    return Linking.openURL(deepLink);
  } else {
    return Linking.openURL(webLink); // Browser fallback
  }
};



const settings = () => {
  return (
   <SafeAreaView style={{ flex: 1, backgroundColor: "#0A071E" }}>
      <View style={styles.midbox}>
        <Text style={styles.midtext}>Dark Mode</Text>
        <TouchableOpacity
          onPress={openWhatsapp}
          style={{
            marginTop: 20,
            backgroundColor: "#25D366",
            padding: 12,
            borderRadius: 10,
            width: "70%",
            alignSelf: "center",
          }}
        >
          <Text style={{ color: "white", textAlign: "center", fontSize: 18, fontWeight: "700" }}>
            Contact on WhatsApp
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default settings

const styles = StyleSheet.create({
  midbox: {
    width: "70%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 400,
  },
  midtext: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
  },
});