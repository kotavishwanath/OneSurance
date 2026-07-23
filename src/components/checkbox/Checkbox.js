import React from 'react';
import {StyleSheet, View} from 'react-native';
import PropTypes from 'prop-types';
import Icon from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  checkbox: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#019ae8',
    borderRadius: 3,
  },
  checkboxFilled: {
    backgroundColor: '#019ae8',
  },
});

const Checkbox = ({active = false}) => (
    <View style={[styles.checkbox, active && styles.checkboxFilled]}>
      {active && <Icon name="check" size={14} color="#ffffff"/>}
    </View>
);

Checkbox.propTypes = {
  active: PropTypes.bool.isRequired,
};

export {Checkbox};
