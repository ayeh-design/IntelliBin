import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";

import { doc, updateDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebaseconfig";

export default function Control() {
  const [isLidOpen, setIsLidOpen] = useState(false);

  const [lastDetected, setLastDetected] = useState({
    item: "--",
    category: "",
    timestamp: "",
  });

  const [status, setStatus] = useState("Idle");

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "Command", "current"),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();

          setIsLidOpen(data.OpenLid || false);

          setLastDetected({
            item: data["Last Detected Item"] || "--",
            category: data["Last Category"] || "",
            timestamp: data["Last Detection Time"] || "",
          });

          setStatus(data.Status || "Idle");
        }
      }
    );

    return unsubscribe;
  }, []);

  const rotateBin = async () => {
    await updateDoc(doc(db, "Command", "current"), {
      RotateBin: true,
    });
  };

  const startScan = async () => {
    await updateDoc(doc(db, "Command", "current"), {
      Scan: true,
    });
  };

  const resetSystem = async () => {
    await updateDoc(doc(db, "Command", "current"), {
      ResetSystem: true,
    });
  };

  const toggleLid = async (value: boolean) => {
    setIsLidOpen(value);

    await updateDoc(doc(db, "Command", "current"), {
      OpenLid: value,
    });
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
         
          {/* TOP GREEN HEADER */}

          <View style={styles.topBar}>
            <View style={styles.logoCircle}>
              <Ionicons
                name="trash-outline"
                size={22}
                color="#00B140"
              />
            </View>

            <View>
              <Text style={styles.appTitle}>IntelliBin</Text>
              <Text style={styles.appSub}>
                Smart Waste Management
              </Text>
            </View>
          </View>

          {/* PAGE HEADER */}

          <View style={styles.pageHeader}>
            <Text style={styles.title}>
              Control Panel
            </Text>

            <Text style={styles.subtitle}>
              Manage your IntelliBin
            </Text>
          </View>

          {/* CAMERA CARD */}

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconBlue}>
                <Ionicons
                  name="camera-outline"
                  size={22}
                  color="#2563EB"
                />
              </View>

              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.cardTitle}>
                  Camera Scan
                </Text>

                <Text style={styles.cardSub}>
                  AI-powered detection
                </Text>
              </View>

              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {status}
                </Text>
              </View>
            </View>

            <View style={styles.detectBox}>
              <Text style={styles.detectLabel}>
                Last Detected Item
              </Text>

              <Text style={styles.detectValue}>
                {lastDetected.item}
              </Text>

              <Text style={styles.detectTime}>
                {lastDetected.timestamp || "No recent activity"}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.scanButton}
              onPress={startScan}
            >
              <Text style={styles.scanText}>
                Start Scan
              </Text>
            </TouchableOpacity>
          </View>

          {/* MANUAL CONTROLS */}

          <Text style={styles.sectionTitle}>
            Manual Controls
          </Text>

          {/* ROTATE */}

          <TouchableOpacity
            style={styles.controlCard}
            onPress={rotateBin}
          >
            <View style={styles.iconPurple}>
              <Ionicons
                name="refresh"
                size={22}
                color="#9333EA"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.controlTitle}>
                Rotate Bin
              </Text>

              <Text style={styles.controlSub}>
                Change compartment position
              </Text>
            </View>

            <Ionicons
              name="chevron-forward-circle-outline"
              size={22}
              color="#D1D5DB"
            />
          </TouchableOpacity>

          {/* OPEN LID */}

          <View style={styles.controlCard}>
            <View style={styles.iconOrange}>
              <Ionicons
                name="albums-outline"
                size={22}
                color="#EA580C"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.controlTitle}>
                Open Lid
              </Text>

              <Text style={styles.controlSub}>
                Manual lid control
              </Text>
            </View>

            <Switch
              value={isLidOpen}
              onValueChange={toggleLid}
            />
          </View>

          {/* RESET */}

          <TouchableOpacity
            style={styles.resetCard}
            onPress={resetSystem}
          >
            <View style={styles.iconRed}>
              <Ionicons
                name="refresh-circle-outline"
                size={22}
                color="#EF4444"
              />
            </View>

            <View>
              <Text style={styles.resetTitle}>
                Reset System
              </Text>

              <Text style={styles.controlSub}>
                Clear all settings
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>

        {/* BOTTOM NAV */}

        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.replace("/dashboard")}
          >
            <Ionicons
              name="home-outline"
              size={24}
              color="#9CA3AF"
            />
            <Text style={styles.inactiveNav}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/tracking")}
          >
            <Ionicons
              name="trending-up-outline"
              size={24}
              color="#9CA3AF"
            />
            <Text style={styles.inactiveNav}>
              Tracking
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons
              name="settings-outline"
              size={24}
              color="#00B140"
            />
            <Text style={styles.activeNav}>
              Control
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/logs")}
          >
            <Ionicons
              name="document-text-outline"
              size={24}
              color="#9CA3AF"
            />
            <Text style={styles.inactiveNav}>
              Logs
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  topBar: {
    backgroundColor: "#00B140",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  appTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
  },

  appSub: {
    color: "white",
    fontSize: 12,
  },

  pageHeader: {
    padding: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
  },

  subtitle: {
    color: "#6B7280",
    marginTop: 4,
  },

  card: {
    backgroundColor: "white",
    marginHorizontal: 12,
    borderRadius: 18,
    padding: 15,
    marginBottom: 20,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBlue: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
  },

  badge: {
    backgroundColor: "#D1FAE5",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 15,
  },

  badgeText: {
    color: "#047857",
    fontWeight: "600",
  },

  cardTitle: {
    fontWeight: "bold",
    fontSize: 16,
  },

  cardSub: {
    color: "#6B7280",
    fontSize: 12,
  },

  detectBox: {
    backgroundColor: "#F3F4F6",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
  },

  detectLabel: {
    color: "#6B7280",
    fontSize: 12,
  },

  detectValue: {
    fontWeight: "bold",
    fontSize: 18,
    marginTop: 5,
  },

  detectTime: {
    color: "#9CA3AF",
    marginTop: 5,
  },

  scanButton: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
  },

  scanText: {
    color: "white",
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginHorizontal: 12,
    marginBottom: 10,
  },

  controlCard: {
    backgroundColor: "white",
    marginHorizontal: 12,
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  iconPurple: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3E8FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  iconOrange: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFEDD5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  iconRed: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  controlTitle: {
    fontWeight: "bold",
    fontSize: 15,
  },

  controlSub: {
    color: "#6B7280",
    fontSize: 12,
  },

  resetCard: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#FECACA",
    marginHorizontal: 12,
    borderRadius: 16,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 100,
  },

  resetTitle: {
    color: "#DC2626",
    fontWeight: "bold",
  },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 75,
    backgroundColor: "white",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  navItem: {
    alignItems: "center",
  },

  activeNav: {
    color: "#00B140",
    fontSize: 12,
  },

  inactiveNav: {
    color: "#9CA3AF",
    fontSize: 12,
  },
});