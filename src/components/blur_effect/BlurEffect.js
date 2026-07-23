import React from 'react';
import {StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const BlurEffect = () => {
  return (
      <LinearGradient
          start={{x: 0, y: 1}}
          end={{x: 0, y: 0}}
          colors={[
            'rgba(255,255,255,1)',
            'rgba(255,255,255,0.4)',
          ]}
          style={styles.bottomGradient}
      />
  );
};

const styles = StyleSheet.create({
  bottomGradient: {
    width: '100%',
    height: 100,
    position: 'absolute',
    bottom: 0,
  },
});

export {BlurEffect};
