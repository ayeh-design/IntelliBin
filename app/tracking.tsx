import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { BarChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";

import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebaseconfig";


export default function Tracking() {
  const [activeTab, setActiveTab] = useState("daily");
  const screenWidth = Dimensions.get("window").width;

  const [trackingData, setTrackingData] = useState({
    daily: [0, 0, 0, 0, 0, 0, 0],
    weekly: [0, 0, 0, 0, 0],
    monthly: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],

    residual: 0,
    recyclable: 0,
    biodegradable: 0,
  });

  const hasData =
    trackingData.residual > 0 ||
    trackingData.recyclable > 0 ||
    trackingData.biodegradable > 0;

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "Tracking", "current"),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();

          setTrackingData({
            daily: [
              data.Daily?.monday || 0,
              data.Daily?.tuesday || 0,
              data.Daily?.wednesday || 0,
              data.Daily?.thursday || 0,
              data.Daily?.friday || 0,
              data.Daily?.saturday || 0,
              data.Daily?.sunday || 0,
            ],

            weekly: [
              data.Weekly?.week1 || 0,
              data.Weekly?.week2 || 0,
              data.Weekly?.week3 || 0,
              data.Weekly?.week4 || 0,
              data.Weekly?.week5 || 0,
            ],

            monthly: [
              data.Monthly?.june || 0,
              data.Monthly?.july || 0,
              data.Monthly?.august || 0,
              data.Monthly?.september || 0,
              data.Monthly?.december || 0,
            ],

            residual: data.Residual || 0,
            recyclable: data.Recyclable || 0,
            biodegradable: data.Biodegradable || 0,
          });
        }
      }
    );

    return unsubscribe;
  }, []);

  const dailyChart = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        data: trackingData.daily,
      },
    ],
  };

  const weeklyChart = {
    labels: ["W1", "W2", "W3", "W4", "W5"],
    datasets: [
      {
        data: trackingData.weekly,
      },
    ],
  };

  const monthlyChart = {
    labels: ["June", "July", "August", "September"],
    datasets: [
      {
        data: trackingData.monthly,
      },
    ],
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      <SafeAreaView style={styles.container}>
        {/* CONTENT */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >

          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Waste Tracking</Text>
            <Text style={styles.subtitle}>Monitor your waste patterns</Text>
          </View>

          {/* SUMMARY CARDS */}
          <View style={styles.cardRow}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Residual</Text>
              <Text style={styles.cardValue}>
                {trackingData.residual} kg
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Recyclable</Text>
              <Text style={styles.cardValue}>
                {trackingData.recyclable} kg
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Biodegradable</Text>
              <Text style={styles.cardValue}>
                {trackingData.biodegradable} kg
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* TOGGLE */}
        <View style={styles.toggle}>
          <TouchableOpacity onPress={() => setActiveTab("daily")}>
            <Text
              style={
                activeTab === "daily"
                  ? styles.activeToggle
                  : styles.inactiveToggle
              }
            >
              Daily
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveTab("weekly")}>
            <Text
              style={
                activeTab === "weekly"
                  ? styles.activeToggle
                  : styles.inactiveToggle
              }
            >
              Weekly
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setActiveTab("monthly")}>
            <Text
              style={
                activeTab === "monthly"
                  ? styles.activeToggle
                  : styles.inactiveToggle
              }
            >
              Monthly
            </Text>
          </TouchableOpacity>
        </View>

        {/* CHART */}
        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>
            {activeTab === "daily" && "Daily Breakdown"}
            {activeTab === "weekly" && "Weekly Trends"}
            {activeTab === "monthly" && "Monthly Overview"}
          </Text>

          {hasData ? (
            <BarChart
              data={
                activeTab === "daily"
                  ? dailyChart
                  : activeTab === "weekly"
                    ? weeklyChart
                    : monthlyChart
              }
              width={screenWidth - 70}
              height={220}
              yAxisLabel=""
              fromZero
              showValuesOnTopOfBars
              chartConfig={{
                backgroundGradientFrom: "#FFFFFF",
                backgroundGradientTo: "#FFFFFF",
                decimalPlaces: 1,
                color: (opacity = 1) =>
                  `rgba(214, 158, 0, ${opacity})`,
                labelColor: (opacity = 1) =>
                  `rgba(0,0,0,${opacity})`,
                barPercentage: 0.5,
              }}
              style={{
                borderRadius: 16,
              }}
            />
          ) : (
            <Text style={styles.noDataText}>
              No data available yet
            </Text>
          )}
        </View>

        {!hasData && (
          <Text style={styles.noDataText}>No data available yet</Text>
        )}

        {/* CATEGORY */}

        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>
            Category Breakdown
          </Text>

          {hasData ? (
            <>
              {/* Residual */}
              <View style={styles.categoryRow}>
                <Text style={styles.categoryLabel}>
                  Residual
                </Text>

                <Text style={styles.categoryPercent}>
                  {trackingData.residual}%
                </Text>
              </View>

              <View style={styles.progressBg}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${trackingData.residual}%`,
                      backgroundColor: "#EF4444",
                    },
                  ]}
                />
              </View>

              {/* Recyclable */}
              <View style={styles.categoryRow}>
                <Text style={styles.categoryLabel}>
                  Recyclable
                </Text>

                <Text style={styles.categoryPercent}>
                  {trackingData.recyclable}%
                </Text>
              </View>

              <View style={styles.progressBg}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${trackingData.recyclable}%`,
                      backgroundColor: "#22C55E",
                    },
                  ]}
                />
              </View>

              {/* Biodegradable */}
              <View style={styles.categoryRow}>
                <Text style={styles.categoryLabel}>
                  Biodegradable
                </Text>

                <Text style={styles.categoryPercent}>
                  {trackingData.biodegradable}%
                </Text>
              </View>

              <View style={styles.progressBg}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${trackingData.biodegradable}%`,
                      backgroundColor: "#D69E00",
                    },
                  ]}
                />
              </View>
            </>
          ) : (
            <Text style={styles.noDataText}>
              Waiting for data from sensors
            </Text>
          )}
        </View>

        {/* BOTTOM NAV */}
        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.replace("/dashboard")}
          >
            <Ionicons name="home-outline" size={24} color="#9CA3AF" />
            <Text style={styles.inactiveNav}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="trending-up-outline" size={24} color="#00B140" />
            <Text style={styles.activeNav}>Tracking</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.replace("/control")}
          >
            <Ionicons name="settings-outline" size={24} color="#9CA3AF" />
            <Text style={styles.inactiveNav}>Control</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.replace("/logs")}
          >
            <Ionicons name="document-text-outline" size={24} color="#9CA3AF" />
            <Text style={styles.inactiveNav}>Logs</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView >
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F4F4",
    padding: 15,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#6B7280",
    marginTop: 4,
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  card: {
    width: "30%",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  cardTitle: {
    color: "#6B7280",
  },

  cardValue: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },

  toggle: {
    flexDirection: "row",
    backgroundColor: "#E5E7EB",
    borderRadius: 20,
    padding: 5,
    marginBottom: 20,
    justifyContent: "space-around",
  },

  activeToggle: {
    backgroundColor: "#00B140",
    color: "white",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    overflow: "hidden",
  },

  inactiveToggle: {
    color: "#6B7280",
    paddingVertical: 8,
  },

  chartCard: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },

  noDataText: {
    textAlign: "center",
    color: "#9CA3AF",
    marginTop: 20,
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
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    marginBottom: 6,
  },

  categoryLabel: {
    fontSize: 14,
    color: "#374151",
  },

  categoryPercent: {
    fontSize: 14,
    fontWeight: "bold",
  },

  progressBg: {
    height: 10,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 10,
  },

  progressFill: {
    height: "100%",
    borderRadius: 10,
  },

});
