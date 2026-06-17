import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";

import {
  collection,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";

import { db } from "../../firebaseconfig";

export default function Logs() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const q = query(
  collection(db, "Logs"),
  orderBy("Timestamp", "desc")
);

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = [];

      snapshot.forEach((doc) => {
        data.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      setLogs(data);
    });

    return unsubscribe;
  }, []);

  const totalScans = logs.length;

  const residualCount = logs.filter(
    (log) => log.Category === "Residual"
  ).length;

  const recyclableCount = logs.filter(
    (log) => log.Category === "Recyclable"
  ).length;

  const biodegradableCount = logs.filter(
    (log) => log.Category === "Biodegradable"
  ).length;

const getCategoryIcon = (category) => {
  switch (category) {
    case "Recyclable":
      return "♻️";
    case "Biodegradable":
      return "🌱";
    case "Residual":
      return "🗑️";
    default:
      return "📦";
  }
};

const getCategoryColor = (category) => {
  switch (category) {
    case "Recyclable":
      return "#22C55E";
    case "Biodegradable":
      return "#EAB308";
    case "Residual":
      return "#EF4444";
    default:
      return "#D1D5DB";
  }
};

const getTimeAgo = (timestamp) => {
  if (!timestamp) return "";

  const date = timestamp.toDate();
  const now = new Date();

  const diff = Math.floor((now - date) / 1000);

  if (diff < 60) {
    return `${diff}s ago`;
  }

  if (diff < 3600) {
    return `${Math.floor(diff / 60)} min ago`;
  }

  if (diff < 86400) {
    return `${Math.floor(diff / 3600)} hr ago`;
  }

  return `${Math.floor(diff / 86400)} day ago`;
};

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>
            Activity Logs
          </Text>

          <Text style={styles.subtitle}>
            Recent waste detection history
          </Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {/* SUMMARY CARD */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <View>
                <Text style={styles.summaryLabel}>
                  Total Scans
                </Text>

                <Text style={styles.summaryNumber}>
                  {totalScans}
                </Text>
              </View>

              <View style={styles.summaryIcon}>
                <Ionicons
                  name="cube-outline"
                  size={30}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>
                  {residualCount}
                </Text>

                <Text style={styles.statText}>
                  Residual
                </Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statNumber}>
                  {recyclableCount}
                </Text>

                <Text style={styles.statText}>
                  Recyclable
                </Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statNumber}>
                  {biodegradableCount}
                </Text>

                <Text style={styles.statText}>
                  Biodegradable
                </Text>
              </View>
            </View>
          </View>

          {/* RECENT ACTIVITY */}
          <Text style={styles.sectionTitle}>
            Recent Activity
          </Text>

          {logs.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>
                No Activity Yet
              </Text>

              <Text style={styles.emptyText}>
                Logs will appear here once the
                system starts detecting waste.
              </Text>
            </View>
          ) : (
            logs.map((log) => (
              <View
  key={log.id}
  style={[
    styles.logCard,
    {
      borderLeftWidth: 5,
      borderLeftColor: getCategoryColor(log.Category),
    },
  ]}
>
  <View style={styles.iconCircle}>
    <Text style={{ fontSize: 24 }}>
      {getCategoryIcon(log.Category)}
    </Text>
  </View>

  <View style={{ flex: 1 }}>
    <Text style={styles.itemName}>
      {log.Item}
    </Text>

    <Text
      style={{
        color: getCategoryColor(log.Category),
        fontWeight: "600",
        marginTop: 4,
      }}
    >
      {log.Category}
    </Text>
  </View>

  <Text style={styles.timeText}>
  {getTimeAgo(log.Timestamp)}
</Text>
</View>
            ))
          )}
        </ScrollView>

        {/* BOTTOM NAV */}
        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() =>
              router.replace("/dashboard")
            }
          >
            <Ionicons
              name="home-outline"
              size={24}
              color="#9CA3AF"
            />
            <Text style={styles.inactiveNav}>
              Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() =>
              router.replace("/tracking")
            }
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

          <TouchableOpacity
            style={styles.navItem}
            onPress={() =>
              router.replace("/control")
            }
          >
            <Ionicons
              name="settings-outline"
              size={24}
              color="#9CA3AF"
            />
            <Text style={styles.inactiveNav}>
              Control
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
          >
            <Ionicons
              name="document-text-outline"
              size={24}
              color="#00B140"
            />
            <Text style={styles.activeNav}>
              Logs
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  header: {
    backgroundColor: "#00B140",
    padding: 20,
    paddingTop: 50,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
  },

  subtitle: {
    color: "#E5E7EB",
    marginTop: 4,
  },

  content: {
    padding: 12,
    paddingBottom: 100,
  },

  summaryCard: {
    backgroundColor: "#00C443",
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
  },

  summaryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  summaryLabel: {
    color: "#FFFFFF",
    fontSize: 16,
  },

  summaryNumber: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "700",
  },

  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  statBox: {
    flex: 1,
    backgroundColor: "#12D453",
    marginHorizontal: 4,
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },

  statNumber: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 18,
  },

  statText: {
    color: "#FFFFFF",
    fontSize: 12,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },

  itemTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  categoryText: {
    marginTop: 4,
    fontWeight: "600",
  },

  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  emptyBox: {
    backgroundColor: "#FFFFFF",
    padding: 30,
    borderRadius: 18,
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  emptyText: {
    color: "#6B7280",
    textAlign: "center",
    marginTop: 6,
  },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 75,
    backgroundColor: "#FFFFFF",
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

  logCard: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "white",
  padding: 15,
  borderRadius: 15,
  marginBottom: 12,
},

iconCircle: {
  width: 50,
  height: 50,
  borderRadius: 25,
  backgroundColor: "#F3F4F6",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 12,
},

itemName: {
  fontSize: 16,
  fontWeight: "bold",
},

timeText: {
  fontSize: 12,
  color: "#6B7280",
  maxWidth: 90,
  textAlign: "right",
},
});