
import React, { useRef } from 'react';
import { View, StyleSheet, Button, Text, TouchableOpacity } from 'react-native';
import Signature, { SignatureViewRef } from 'react-native-signature-canvas';

interface SignatureScreenProps {
  onOK: (signature: string) => void;
  onCancel: () => void;
}

export default function SignatureScreen({ onOK, onCancel }: SignatureScreenProps) {
  const ref = useRef<SignatureViewRef>(null);

  const handleOK = (signature: string) => {
    onOK(signature);
  };

  const handleClear = () => {
    ref.current?.clearSignature();
  };

  const handleConfirm = () => {
    ref.current?.readSignature();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>E-Signature</Text>
      </View>
      <Signature
        ref={ref}
        onOK={handleOK}
        webStyle={`.m-signature-pad--footer {display: none; margin: 0px;}`}
        style={styles.signatureBox}
      />
      <View style={styles.buttonRow}>
        <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onCancel}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={handleClear}>
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.confirmButton]} onPress={handleConfirm}>
          <Text style={styles.buttonText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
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
  signatureBox: {
    flex: 1,
    margin: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#A5B4CB',
  },
  clearButton: {
    backgroundColor: '#F57C00',
  },
  confirmButton: {
    backgroundColor: '#1976D2',
  },
});
