import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebaseconfig";

export default function TestScreen() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "Bins", "bin001"),
      (snapshot) => {
        if (snapshot.exists()) {
          console.log(snapshot.data());
          setData(snapshot.data());
        }
      }
    );

    return unsubscribe;
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text>{JSON.stringify(data, null, 2)}</Text>
    </View>
  );
}