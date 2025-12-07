import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';

type Props = TextInputProps & {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
};

const CustomInput: React.FC<Props> = (props) => {
  return (
    <View style={styles.wrapper}>
      <TextInput
        {...props}
        placeholder={props.placeholder}
        value={props.value}
        onChangeText={props.onChangeText}
        style={styles.input}
        placeholderTextColor="#999"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    fontSize: 15,
  },
});

export default CustomInput;