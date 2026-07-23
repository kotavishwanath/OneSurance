import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import PropTypes from 'prop-types';
import Icon from 'react-native-vector-icons/Feather';
import {P} from '..';

const styles = StyleSheet.create({
  inputView: {
    flexDirection: 'column',
    marginTop: 10,
  },
  defaultLabelStyles: {
    fontSize: 13,
  },
  defaultInputStyles: {
    flex: 1,
    height: 40,
    fontSize: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
    paddingVertical: 0,
    paddingLeft: 0,
    paddingRight: 30,
    margin: 0,
  },
  inputWrapper: {
    position: 'relative',
    flexDirection: 'row',
  },
  inputIcon: {
    position: 'absolute',
    top: 9,
    right: 0,
    fontSize: 20,
    opacity: 0.5,
    zIndex: 5,
  },
  inputValidationText: {
    fontSize: 14,
    color: '#000000',
    opacity: 0.5,
    marginTop: 5,
  },
});

const PasswordInput = props => {

  const [isPassWordVisible, setIsPasswordVisible] = useState(false);
  const [passwordValidations, setPasswordValidations] = useState({
    min8Chars: false,
    oneUppercase: false,
    oneLowercase: false,
    oneDigit: false,
  });

  const {style, label, labelStyle, inputStyle, value, onChange} = props;

  useEffect(() => {
    checkPasswordValidations();
  }, [value]);

  const checkPasswordValidations = () => {
    setPasswordValidations(prevPasswordValidations => {
      let tempPrevPasswordValidations = {...prevPasswordValidations};
      tempPrevPasswordValidations.min8Chars = value.length >= 8;
      tempPrevPasswordValidations.oneUppercase = /[A-Z]/.test(value);
      tempPrevPasswordValidations.oneLowercase = /[a-z]/.test(value);
      tempPrevPasswordValidations.oneDigit = /\d/.test(value);
      return tempPrevPasswordValidations;
    });
  };

  const handlePasswordVisibility = () => setIsPasswordVisible(
      isPassWordVisible => !isPassWordVisible);

  const inputViewStyles = style === undefined ?
      styles.inputView :
      [styles.inputView, style];
  const labelStyles = labelStyle === undefined ?
      styles.defaultLabelStyles :
      [styles.defaultLabelStyles, labelStyle];
  const inputStyles = inputStyle === undefined ?
      styles.defaultInputStyles :
      [styles.defaultInputStyles, inputStyle];

  const buildPasswordValidationText = () => {
    const {
      min8Chars,
      oneLowercase,
      oneDigit,
      oneUppercase,
    } = passwordValidations;
    return <Text style={styles.inputValidationText}>
      <P color={min8Chars ? 'green' : ''}>Minimum 8 characters</P> ,
      <P color={oneUppercase ? 'green' : ''}>1 uppercase</P> ,
      <P color={oneLowercase ? 'green' : ''}>1 lowercase</P> ,
      <P color={oneDigit ? 'green' : ''}>1 number</P>
    </Text>;
  };

  return (
      <View style={inputViewStyles}>
        <Text style={labelStyles}>{label}</Text>
        <View style={styles.inputWrapper}>
          <TextInput
              secureTextEntry={!isPassWordVisible}
              style={inputStyles}
              value={value}
              onChange={onChange}
          />
          <Icon
              name={!isPassWordVisible ? 'eye' : 'eye-off'}
              style={styles.inputIcon}
              onPress={handlePasswordVisibility}
          />
        </View>
        {buildPasswordValidationText()}
      </View>
  );
};

PasswordInput.propTypes = {
  label: PropTypes.string.isRequired,
  labelStyle: PropTypes.object,
  style: PropTypes.object,
  value: PropTypes.any,
  onChange: PropTypes.func,
};

export {PasswordInput};
