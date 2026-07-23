import React from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import PropTypes from 'prop-types';

const styles = StyleSheet.create({
  inputView: {
    flexDirection: 'column',
    marginTop: 10,
  },
  defaultLabelStyles: {
    fontSize: 13,
  },
  defaultInputStyles: {
    height: 40,
    fontSize: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
    padding: 0,
    margin: 0,
  },
  subLabelStyles: {
    fontSize: 12,
    color: '#000000',
    opacity: 0.5,
    marginTop: 5,
  },
});

const Input = props => {
  const {
    style,
    label,
    subLabel,
    labelStyle,
    inputStyle,
    value,
    onChangeText,
  } = props;

  const inputViewStyles = style === undefined ?
      styles.inputView :
      [styles.inputView, style];
  const labelStyles = labelStyle === undefined ?
      styles.defaultLabelStyles :
      [styles.defaultLabelStyles, labelStyle];
  const inputStyles = inputStyle === undefined ?
      styles.defaultInputStyles :
      [styles.defaultInputStyles, inputStyle];

  return (
      <View style={inputViewStyles}>
        <Text style={labelStyles}>{label}</Text>
        <TextInput
            style={inputStyles}
            value={value}
            autoCorrect={false}
            onChangeText={onChangeText}
        />
        {subLabel && <Text style={styles.subLabelStyles}>{subLabel}</Text>}
      </View>
  );
};

Input.propTypes = {
  style: PropTypes.object,
  label: PropTypes.string.isRequired,
  subLabel: PropTypes.string,
  labelStyle: PropTypes.object,
  inputStyle: PropTypes.object,
  value: PropTypes.any,
  onChangeText: PropTypes.func,
};

export {Input};
