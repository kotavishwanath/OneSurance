import React, {memo} from 'react';
import {Pressable, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  notificationIconWrapper: {
    width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationIcon: {
    color: '#ffffff',
    fontSize: 25,
  },
});

const SavedAddressRightIcon = memo(() => {
  const navigation = useNavigation();

  const goToNotificationScreen = () => {
    navigation.navigate('AddNewAddress');
  };

  return (
      <Pressable style={styles.notificationIconWrapper}
                 onPress={goToNotificationScreen}>
        <Feather name="plus" style={styles.notificationIcon}/>
      </Pressable>
  );
});

export default SavedAddressRightIcon;
