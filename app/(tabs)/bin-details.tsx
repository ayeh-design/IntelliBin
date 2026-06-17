import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";

import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebaseconfig";

export default function DashboardScreen() {
  const [binData, setBinData] = useState({
    Residual: 0,
    Recyclable: 0,
    Biodegradable: 0,
    Status: "No Data",
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "Bins", "bin001"),
      (snapshot) => {
        if (snapshot.exists()) {
          setBinData(snapshot.data() as any);
        }
      }
    );

    return unsubscribe;
  }, []);

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top"]}
    >
      {/* Green Header */}
      <View style={styles.banner}>
        <View style={styles.bannerContent}>
          <View style={styles.bannerIcon}>
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={24}
              color="#9CA3AF"
            />
          </View>

          <View>
            <Text style={styles.bannerTitle}>
              IntelliBin
            </Text>

            <Text style={styles.bannerSubtitle}>
              Smart Waste Management
            </Text>
          </View>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.contentContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 30,
          }}
        >
          <View style={styles.header}>
            <Text style={styles.title}>
              Dashboard
            </Text>

            <Text style={styles.subtitle}>
              Real-time monitoring overview
            </Text>
          </View>

          {/* Residual Waste */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.leftSection}>
                <View style={styles.iconCircle}>
                  <MaterialCommunityIcons
                    name="trash-can-outline"
                    size={26}
                    color="#FF3B30"
                  />
                </View>

                <View>
                  <Text style={styles.redTitle}>
                    Residual Waste
                  </Text>

                  <Text style={styles.compartment}>
                    Compartment 1
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.alertBadge,
                  {
                    backgroundColor:
                      binData.Status === "Available"
                        ? "#DFF5E1"
                        : "#FFECEC",
                  },
                ]}
              >

                <Text
                  style={[
                    styles.alertText,
                    {
                      color:
                        binData.Status === "Available"
                          ? "#00B140"
                          : "#FF3B30",
                    },
                  ]}
                >
                  {binData.Status}
                </Text>
              </View>
            </View>

            <View style={styles.fillRow}>
              <Text style={styles.fillLabel}>
                Fill Level
              </Text>

              <Text style={styles.percent}>
                {binData.Residual}%
              </Text>
            </View>

            <View style={styles.progressBg}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${binData.Residual}%`,
                    backgroundColor: "#FF3B30",
                  },
                ]}
              />
            </View>

            <Text style={styles.capacity}>
              {binData.Residual}% Full
            </Text>
          </View>

          {/* Recyclable */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.leftSection}>
                <View style={styles.iconCircle}>
                  <FontAwesome5
                    name="recycle"
                    size={22}
                    color="#00B140"
                  />
                </View>

                <View>
                  <Text style={styles.greenTitle}>
                    Recyclable
                  </Text>

                  <Text style={styles.compartment}>
                    Compartment 2
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.fillRow}>
              <Text style={styles.fillLabel}>
                Fill Level
              </Text>

              <Text style={styles.percent}>
                {binData.Recyclable}%
              </Text>
            </View>

            <View style={styles.progressBg}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${binData.Recyclable}%`,
                    backgroundColor: "#00B140",
                  },
                ]}
              />
            </View>

            <Text style={styles.capacity}>
              {binData.Recyclable}% Full
            </Text>
          </View>

          {/* Biodegradable */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.leftSection}>
                <View style={styles.iconCircle}>
                  <MaterialCommunityIcons
                    name="sprout"
                    size={26}
                    color="#D69E00"
                  />
                </View>

                <View>
                  <Text style={styles.yellowTitle}>
                    Biodegradable
                  </Text>

                  <Text style={styles.compartment}>
                    Compartment 3
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.fillRow}>
              <Text style={styles.fillLabel}>
                Fill Level
              </Text>

              <Text style={styles.percent}>
                {binData.Biodegradable}%
              </Text>
            </View>

            <View style={styles.progressBg}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${binData.Biodegradable}%`,
                    backgroundColor: "#D69E00",
                  },
                ]}
              />
            </View>

            <Text style={styles.capacity}>
              {binData.Biodegradable}% Full
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#00B328",
  },

  banner: {
    backgroundColor: "#00B328",
    paddingHorizontal: 16,
    paddingBottom: 20,
  },

  bannerContent: {
    flexDirection: "row",
    alignItems: "center",
  },

  bannerIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
  },

  bannerSubtitle: {
    color: "#E8F5E9",
    fontSize: 13,
  },

  contentContainer: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 10,
  },

  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
  },

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 18,
    padding: 18,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,

    elevation: 3,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  redTitle: {
    color: "#FF3B30",
    fontSize: 18,
    fontWeight: "700",
  },

  greenTitle: {
    color: "#00B140",
    fontSize: 18,
    fontWeight: "700",
  },

  yellowTitle: {
    color: "#D69E00",
    fontSize: 18,
    fontWeight: "700",
  },

  compartment: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
  },

  alertBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFECEC",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },

  alertText: {
    color: "#FF3B30",
    fontSize: 12,
    marginLeft: 4,
  },

  fillRow: {
    marginTop: 18,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  fillLabel: {
    fontSize: 15,
    color: "#374151",
  },

  percent: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
  },

  progressBg: {
    height: 14,
    borderRadius: 10,
    backgroundColor: "#E5E7EB",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 10,
  },

  capacity: {
    textAlign: "center",
    marginTop: 6,
    fontSize: 12,
    color: "#6B7280",
  },
});