import React, {memo} from 'react';
import {Pressable, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';

const styles = StyleSheet.create({
  notificationIconWrapper: {
    width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareIcon: {
    color: '#ffffff',
    fontSize: 25,
  },
});

const DigitalMonitorRightIcon = memo(() => {
  const navigation = useNavigation();

  const goToNotificationScreen = () => {
    navigation.navigate('AddNewAddress');
  };

  return (
      <Pressable style={styles.notificationIconWrapper}
                 onPress={goToNotificationScreen}>
        {/* <Feather name="share" style={styles.shareIcon}/> */}
      </Pressable>
  );
});

export default DigitalMonitorRightIcon;
