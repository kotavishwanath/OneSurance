import React from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import PropTypes from 'prop-types';

const styles = StyleSheet.create({
  progressbar: {
    flexDirection: 'row',
    width: '100%',
    height: 8,
    position: 'relative',
    backgroundColor: '#E5E3F1',
    borderRadius: 8,
  },
  progressbarActive: {
    height: 8,
    position: 'relative',
    backgroundColor: 'rgba(0, 160, 107,1)',
    borderRadius: 8,
  },
});

const Progressbar = ({percentage = 0}) => {
  return (
      <View style={styles.progressbar}>
        <Animated.View
            style={[styles.progressbarActive, {width: percentage + '%'}]}/>
      </View>
  );
};

Progressbar.propTypes = {
  percentage: PropTypes.number,
};

export {Progressbar};
