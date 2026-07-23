import React from 'react';
import {Image, StyleSheet} from 'react-native';
import DashboardHeader from '../../../asserts/Images/DashboardHeader.png';

const styles = StyleSheet.create({
  headerBackgroundImage: {
    width: '100%',
    height: '100%',
  },
});

const HeaderBackgroundImage = () => {
  return (
      <Image
          source={DashboardHeader}
          style={styles.headerBackgroundImage}
      />
  );
};

export default HeaderBackgroundImage;
