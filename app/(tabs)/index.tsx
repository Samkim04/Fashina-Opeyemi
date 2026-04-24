import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [input, setInput] = useState('');

  const handlePress = (value: string) => {
    setInput((prev) => prev + value);
  };

  const clear = () => setInput('');

  const calculate = () => {
    try {
      // evaluate expression
      const result = eval(input);
      setInput(String(result));
    } catch {
      setInput('Error');
    }
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.display}>{input || '0'}</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.clearBtn} onPress={clear}>
          <Text style={styles.btnText}>C</Text>
        </TouchableOpacity>
      </View>

      {buttons.map((row, i) => (
        <View key={i} style={styles.row}>
          {row.map((btn) => (
            <TouchableOpacity
              key={btn}
              style={styles.button}
              onPress={() =>
                btn === '=' ? calculate() : handlePress(btn)
              }
            >
              <Text style={styles.btnText}>{btn}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    backgroundColor: '#000',
  },
  display: {
    fontSize: 48,
    color: '#fff',
    textAlign: 'right',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  button: {
    flex: 1,
    backgroundColor: '#333',
    margin: 5,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearBtn: {
    flex: 1,
    backgroundColor: 'red',
    margin: 5,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 24,
  },
});