
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
  Button,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { employees, Employee } from '@/data/employees';
import { useState } from 'react';
import SignatureScreen from '@/components/SignatureScreen';

export default function EmployeeDetailScreen() {
  const { id } = useLocalSearchParams();
  const [employee, setEmployee] = useState<Employee | undefined>(
    employees.find((e) => e.id === id)
  );
  const [showSignatureScreen, setShowSignatureScreen] = useState(false);

  if (!employee) {
    return (
      <View style={styles.container}>
        <Text>Employee not found.</Text>
      </View>
    );
  }

  const getStatusColor = (status: Employee['status']) => {
    switch (status) {
      case 'With Employee':
        return '#2E7D32'; // Green
      case 'With Company':
        return '#1976D2'; // Blue
      case 'Transferred':
        return '#F57C00'; // Orange
      default:
        return '#666';
    }
  };

  const handleCollectPassport = () => {
    setShowSignatureScreen(true);
  };

  const onSignatureOK = (signature: string) => {
    console.log(signature);
    setShowSignatureScreen(false);
    setEmployee({ ...employee, status: 'With Company' });
    Alert.alert('Success', 'Passport collected successfully.');
  };

  const onSignatureCancel = () => {
    setShowSignatureScreen(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Employee Details</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.employeeName}>{employee.name}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(employee.status) },
            ]}
          >
            <Text style={styles.statusBadgeText}>{employee.status}</Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Employee ID</Text>
          <Text style={styles.detailValue}>{employee.id}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Phone</Text>
          <Text style={styles.detailValue}>{employee.phone}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Company</Text>
          <Text style={styles.detailValue}>{employee.company}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Passport No.</Text>
          <Text style={styles.detailValue}>{employee.passportNumber}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Expiry Date</Text>
          <Text style={styles.detailValue}>{employee.expiryDate}</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={handleCollectPassport}>
          <Text style={styles.actionButtonText}>Collect Passport</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>History</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showSignatureScreen}>
        <SignatureScreen onOK={onSignatureOK} onCancel={onSignatureCancel} />
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0D1B2A',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
    paddingBottom: 15,
    marginBottom: 15,
  },
  employeeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0D1B2A',
  },
  statusBadge: {
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  statusBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  detailLabel: {
    fontSize: 16,
    color: '#4A5568',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 16,
    color: '#0D1B2A',
    fontWeight: '600',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 20,
  },
  actionButton: {
    backgroundColor: '#1976D2',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

