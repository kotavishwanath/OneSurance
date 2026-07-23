import React from 'react';
import {StyleSheet, View} from 'react-native';
import PropTypes from 'prop-types';

const styles = StyleSheet.create({
  radio: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#019ae8',
    borderRadius: 10,
    marginRight: 15,
    // padding: 4,
    marginLeft: 28,
  },
  radioFilled: {
    width: 12,
    height: 12,
    backgroundColor: '#019ae8',
    borderRadius: 6,
  },
});

const Radio = ({active = false}) => {
  return (
      <View style={styles.radio}>
        {
          active && (
              <View style={styles.radioFilled}/>
          )
        }
      </View>
  );
};

Radio.propTypes = {
  active: PropTypes.bool.isRequired,
};

export {Radio};
