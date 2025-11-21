import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import care from "@/assets/images/take care.png";

const Details = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0A071E" }}>
      <View style={styles.midbox}>
        <Image
          source={care}
          style={{ width: 400, height: 460, borderRadius: 10 }}
        />
        <Text
          style={{
            color: "white",
            fontSize: 26,
            fontWeight: "800",
            marginTop: 22,
          }}
        >
          Aztech Batman: Clash of Empires
        </Text>
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "300",
            marginTop: 15,
          }}
        >
          Rating R
        </Text>
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "300",
            marginTop: 5,
          }}
        >
          Genre: Animation, Action, Adventure
        </Text>
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "300",
            marginTop: 5,
          }}
        >
          Actors: Omar chapparo, Raymond Cruz, Horacio Gracia Rojas
        </Text>
        <Text
          style={{
            color: "white",
            fontSize: 20,
            fontWeight: "400",
            marginTop: 22,
          }}
        >
          Plot: A young Aztec boy experiences tragedy when his father is
          murdered by Spanish Conquisadors. Youhalli escapes Tenochitlan to warn
          King Moctezuma and his high priest, Yoka of Imminent danger.
        </Text>
        <Text
          style={{
            color: "white",
            fontSize: 22,
            fontWeight: "500",
            marginTop: 70,
            alignSelf: "flex-end",
          }}
        >
          Year of Release: 2024.
        </Text>
      </View>
    </SafeAreaView>
  );
}

export default Details

const styles = StyleSheet.create({
  midbox: {
    width: "90%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 50,
  },
});