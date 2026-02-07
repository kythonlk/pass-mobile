
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useState, useMemo } from 'react';
import { employees, Employee } from '@/data/employees';
import { Link } from 'expo-router';

type FilterStatus = 'All' | 'With Company' | 'Transferred' | 'With Employee';

export default function DashboardScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('All');

  const filteredEmployees = useMemo(() => {
    let filtered = employees;

    if (filter !== 'All') {
      filtered = filtered.filter((employee) => employee.status === filter);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (employee) =>
          employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          employee.passportNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          employee.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [searchQuery, filter]);

  const totalEntries = useMemo(() => employees.length, []);
  const inPossession = useMemo(
    () => employees.filter((e) => e.status === 'With Company').length,
    []
  );
  const transferred = useMemo(
    () => employees.filter((e) => e.status === 'Transferred').length,
    []
  );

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

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PassportPro</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{totalEntries}</Text>
          <Text style={styles.statLabel}>Database Capacity</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{inPossession}</Text>
          <Text style={styles.statLabel}>Currently Held</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{transferred}</Text>
          <Text style={styles.statLabel}>Transferred</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Employee Passports</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <View style={styles.filterContainer}>
        {(['All', 'With Company', 'Transferred', 'With Employee'] as FilterStatus[]).map(
          (status) => (
            <TouchableOpacity
              key={status}
              style={[styles.filterButton, filter === status && styles.activeFilter]}
              onPress={() => setFilter(status)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  filter === status && styles.activeFilterText,
                ]}
              >
                {status}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      <View style={styles.employeeList}>
        {filteredEmployees.map((employee) => (
          <Link key={employee.id} href={`/employee/${employee.id}`} asChild>
            <TouchableOpacity style={styles.employeeCard}>
              <View style={styles.employeeCardHeader}>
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
              <Text style={styles.employeeDetail}>ID: {employee.id}</Text>
              <Text style={styles.employeeDetail}>Passport: {employee.passportNumber}</Text>
              <Text style={styles.employeeDetail}>Company: {employee.company}</Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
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
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0D1B2A',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
  },
  stat: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    width: '30%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0D1B2A',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  searchInput: {
    height: 45,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  activeFilter: {
    backgroundColor: '#1976D2',
    borderColor: '#1976D2',
  },
  filterButtonText: {
    color: '#1976D2',
    fontWeight: '600',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  employeeList: {
    paddingHorizontal: 20,
  },
  employeeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  employeeCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  employeeName: {
    fontSize: 18,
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
  employeeDetail: {
    fontSize: 14,
    color: '#4A5568',
    marginBottom: 4,
  },
});
