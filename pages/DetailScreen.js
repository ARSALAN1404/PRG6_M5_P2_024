import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function DetailScreen({ route }) {
  const { dataPresensi } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.iconHeader}>
            <MaterialIcons 
              name={dataPresensi.status === "Present" ? "check-circle" : "cancel"} 
              size={60} 
              color={dataPresensi.status === "Present" ? "#28a745" : "#dc3545"} 
            />
          </View>
          
          <Text style={styles.courseName}>{dataPresensi.course}</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Tanggal</Text>
            <Text style={styles.value}>{dataPresensi.date}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Status</Text>
            <Text style={[
              styles.valueStatus,
              dataPresensi.status === "Present" ? styles.presentText : styles.absentText
            ]}>
              {dataPresensi.status === "Present" ? "Hadir" : "Tidak Hadir"}
            </Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Ruangan</Text>
            <Text style={styles.value}>{dataPresensi.room}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Dosen</Text>
            <Text style={styles.value}>{dataPresensi.lecturer}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5"
  },
  content: {
    padding: 20
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1
  },
  iconHeader: {
    alignItems: "center",
    marginBottom: 20
  },
  courseName: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333"
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee"
  },
  label: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500"
  },
  value: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500"
  },
  valueStatus: {
    fontSize: 16,
    fontWeight: "bold"
  },
  presentText: {
    color: "#28a745"
  },
  absentText: {
    color: "#dc3545"
  }
});