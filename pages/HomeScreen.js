import React, { useState, useRef, useMemo } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [note, setNote] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const noteInputRef = useRef(null);

  const attendanceStats = useMemo(() => {
    return {
      totalPresent: 12,
      totalAbsent: 3
    };
  }, []);

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('id-ID'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    if (noteInputRef.current) {
      noteInputRef.current.focus();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Attendance App</Text>
          <Text style={styles.clockText}>{currentTime}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.icon}>
            <MaterialIcons name="person" size={40} color="#555" />
          </View>
          <View>
            <Text style={styles.name}>Arsalan Muflih Zakaria</Text>
            <Text>NIM : 0920240024</Text>
            <Text>Class : TRPL 2 B</Text>
          </View>
        </View>

        <View style={styles.classCard}>
          <Text style={styles.subtitle}>Today's Class</Text>
          <Text>Mobile Programming</Text>
          <Text>08:00 - 10:00</Text>
          <Text>Lab 3</Text>

          {isCheckedIn && (
            <TextInput
              ref={noteInputRef}
              style={styles.inputCatatan}
              placeholder="Tulis catatan (cth: Hadir lab)"
              value={note}
              onChangeText={setNote}
            />
          )}

          <TouchableOpacity
            style={[
              styles.button,
              isCheckedIn ? styles.buttonDisabled : styles.buttonActive
            ]}
            onPress={handleCheckIn}
            disabled={isCheckedIn}
          >
            <Text style={styles.buttonText}>
              {isCheckedIn ? "CHECKED IN" : "CHECK IN"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusCard}>
          <View style={styles.status}>
            <Text style={styles.statusNumber}>{attendanceStats.totalPresent}</Text>
            <Text style={styles.statusLabel}>Total Present</Text>
          </View>
          <View style={styles.status}>
            <Text style={[styles.statusNumber, { color: 'red' }]}>
              {attendanceStats.totalAbsent}
            </Text>
            <Text style={styles.statusLabel}>Total Absent</Text>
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0056A0"
  },
  clockText: {
    fontSize: 16,
    color: "#666"
  },
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1
  },
  icon: {
    marginRight: 15
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5
  },
  classCard: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#0056A0"
  },
  inputCatatan: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginTop: 15,
    marginBottom: 15
  },
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: "center"
  },
  buttonActive: {
    backgroundColor: "#28a745"
  },
  buttonDisabled: {
    backgroundColor: "#6c757d"
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16
  },
  statusCard: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    elevation: 3
  },
  status: {
    alignItems: "center"
  },
  statusNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#28a745"
  },
  statusLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 5
  }
});