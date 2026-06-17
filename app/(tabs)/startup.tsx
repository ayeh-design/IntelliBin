import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
} from "react-native";
import { router } from "expo-router";

export default function Startup() {
  const handleStart = () => {
    router.replace("/dashboard");
  };

  return (
    <ImageBackground
      source={require("../../assets/images/background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Image
          source={require("../../assets/images/intellibinlogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.statusCard}>
          <Text style={styles.statusText}>
            System Ready
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleStart}
        >
          <Text style={styles.buttonText}>
            START UP
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Smart Trash Bin Monitoring System
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  logo: {
    width: 280,
    height: 280,
    marginBottom: 10,
  },

  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#00C853",
  },

  subtitle: {
    color: "#BDBDBD",
    fontSize: 18,
    marginBottom: 30,
  },

  statusCard: {
    width: "90%",
    backgroundColor: "rgba(0,0,0,0.55)",
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 30,
  },

  statusText: {
    color: "#4CAF50",
    fontSize: 18,
    fontWeight: "600",
  },

  button: {
    width: "90%",
    backgroundColor: "#00C853",
    paddingVertical: 20,
    borderRadius: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },

  footer: {
    position: "absolute",
    bottom: 30,
    color: "#FFFFFF",
    fontSize: 14,
  },
  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

});