import React, { useEffect, useState } from "react";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from "react-native";

import {
    MaterialCommunityIcons,
    FontAwesome5,
    Ionicons,
} from "@expo/vector-icons";

import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebaseconfig";

export default function App() {
    const [binData, setBinData] = useState({
        Residual: 0,
        Recyclable: 0,
        Biodegradable: 0,
        Status: "Available",
        TodaysWaste: 0,
        ItemsScanned: 0,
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
        <View style={styles.container}>
            <StatusBar style="light" />

            {/* HEADER */}
            <View style={styles.header}>
                <View style={styles.logoCircle}>
                    <MaterialCommunityIcons
                        name="trash-can-outline"
                        size={25}
                        color="#8E8E93"
                    />
                </View>

                <View>
                    <Text style={styles.title}>IntelliBin</Text>
                    <Text style={styles.subtitle}>
                        Smart Waste Management
                    </Text>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>

                {/* BIN STATUS */}
                <View style={styles.card}>
                    <View style={styles.rowBetween}>
                        <Text style={styles.sectionTitle}>Bin Status</Text>

                        <View style={styles.statusBadge}>
                            <Text style={styles.badgeText}>
                                {binData.Status}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.statusRow}>
                        <MaterialCommunityIcons
                            name="trash-can-outline"
                            size={30}
                            color="#B6AFC7"
                        />

                        <Text style={styles.residualText}>
                            {binData.Status === "Available"
                                ? "Receiving Sensor Data"
                                : "Waiting for Sensor Data"}
                        </Text>
                    </View>

                    <View style={styles.statsContainer}>
                        <View style={styles.smallCard}>
                            <Text style={styles.smallLabel}>
                                Today's Waste
                            </Text>

                            <Text style={styles.smallValue}>
                                {binData.TodaysWaste ?? 0} kg
                            </Text>
                        </View>

                        <View style={styles.smallCard}>
                            <Text style={styles.smallLabel}>
                                Items Scanned
                            </Text>

                            <Text style={styles.smallValue}>
                                {binData.ItemsScanned ?? 0}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* COMPARTMENTS */}
                <View style={styles.compartmentHeader}>
                    <Text style={styles.compartmentTitle}>
                        Compartments
                    </Text>

                    <TouchableOpacity
                        onPress={() => router.push("/bin-details")}
                    >
                        <Text style={styles.viewDetails}>
                            View Details
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Residual */}
                <View style={styles.compartmentCard}>
                    <View style={styles.rowBetween}>
                        <View style={styles.compartmentInfo}>
                            <View style={styles.iconCircle}>
                                <MaterialCommunityIcons
                                    name="trash-can-outline"
                                    size={28}
                                    color="#B6AFC7"
                                />
                            </View>

                            <View>
                                <Text style={styles.redText}>
                                    Residual
                                </Text>
                                <Text style={styles.compartmentSub}>
                                    Compartment 1
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.percent}>
                            {binData.Residual}%
                        </Text>
                    </View>

                    <View style={styles.progressBackground}>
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
                </View>

                {/* Recyclable */}
                <View style={styles.compartmentCard}>
                    <View style={styles.rowBetween}>
                        <View style={styles.compartmentInfo}>
                            <View style={styles.iconCircle}>
                                <FontAwesome5
                                    name="recycle"
                                    size={22}
                                    color="#00B140"
                                />
                            </View>

                            <View>
                                <Text style={styles.greenText}>
                                    Recyclable
                                </Text>
                                <Text style={styles.compartmentSub}>
                                    Compartment 2
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.percent}>
                            {binData.Recyclable}%
                        </Text>
                    </View>

                    <View style={styles.progressBackground}>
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
                </View>

                {/* Biodegradable */}
                <View style={styles.compartmentCard}>
                    <View style={styles.rowBetween}>
                        <View style={styles.compartmentInfo}>
                            <View style={styles.iconCircle}>
                                <MaterialCommunityIcons
                                    name="sprout"
                                    size={28}
                                    color="#D69E00"
                                />
                            </View>

                            <View>
                                <Text style={styles.yellowText}>
                                    Biodegradable
                                </Text>
                                <Text style={styles.compartmentSub}>
                                    Compartment 3
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.percent}>
                            {binData.Biodegradable}%
                        </Text>
                    </View>

                    <View style={styles.progressBackground}>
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
                </View>
            </ScrollView>

            {/* BOTTOM NAV */}
            <View style={styles.bottomNav}>
                <View style={styles.navItem}>
                    <Ionicons
                        name="home-outline"
                        size={24}
                        color="#00B140"
                    />
                    <Text style={styles.activeNav}>Home</Text>
                </View>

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

                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => router.push("/control")}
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
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F4F4",
    },

    header: {
        backgroundColor: "#00B140",
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
    },

    logoCircle: {
        width: 45,
        height: 45,
        borderRadius: 22,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },

    title: {
        color: "white",
        fontSize: 24,
        fontWeight: "bold",
    },

    subtitle: {
        color: "white",
        fontSize: 13,
    },

    card: {
        backgroundColor: "white",
        margin: 15,
        borderRadius: 20,
        padding: 20,
        elevation: 2,
    },

    rowBetween: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: "600",
    },

    statusBadge: {
        backgroundColor: "#F0E3A1",
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },

    badgeText: {
        color: "#9A6B00",
        fontWeight: "600",
    },

    statusRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 20,
    },

    residualText: {
        marginLeft: 10,
        color: "#888",
        fontSize: 16,
    },

    statsContainer: {
        flexDirection: "row",
        marginTop: 20,
        justifyContent: "space-between",
    },

    smallCard: {
        backgroundColor: "#F5F5F5",
        width: "48%",
        padding: 15,
        borderRadius: 15,
    },

    smallLabel: {
        color: "#6B7280",
    },

    smallValue: {
        fontSize: 30,
        fontWeight: "bold",
        marginTop: 5,
    },

    compartmentHeader: {
        marginHorizontal: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },

    compartmentTitle: {
        fontSize: 22,
        fontWeight: "600",
    },

    viewDetails: {
        color: "#00B140",
        fontWeight: "600",
    },

    compartmentCard: {
        backgroundColor: "white",
        marginHorizontal: 15,
        marginBottom: 12,
        borderRadius: 20,
        padding: 15,
    },

    compartmentInfo: {
        flexDirection: "row",
        alignItems: "center",
    },

    iconCircle: {
        width: 45,
        height: 45,
        borderRadius: 22,
        backgroundColor: "#F3F3F3",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
    },

    redText: {
        color: "#FF3B30",
        fontWeight: "600",
        fontSize: 18,
    },

    greenText: {
        color: "#00B140",
        fontWeight: "600",
        fontSize: 18,
    },

    yellowText: {
        color: "#D69E00",
        fontWeight: "600",
        fontSize: 18,
    },

    compartmentSub: {
        color: "#888",
    },

    percent: {
        fontSize: 34,
        fontWeight: "bold",
    },

    progressBackground: {
        height: 8,
        backgroundColor: "#E5E7EB",
        borderRadius: 10,
        marginTop: 15,
    },

    progressFill: {
        height: 8,
        borderRadius: 10,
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
