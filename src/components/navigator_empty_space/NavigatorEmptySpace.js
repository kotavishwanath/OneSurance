import React from 'react';
import {StyleSheet, View} from 'react-native';

const styles = StyleSheet.create({
  backIconWrapper: {
    width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#ffffff',
    fontSize: 27,
  },
});

const NavigatorEmptySpace = () => {
  return (
      <View style={styles.backIconWrapper}/>
  );
};

export default NavigatorEmptySpace;
