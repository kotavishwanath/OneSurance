import React, {memo} from 'react';
import {Image, Pressable, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const styles = StyleSheet.create({
  notificationIconWrapper: {
    width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
});

const checkForNewNotifications = list => {
  const foundIndex = list.findIndex(item => item.readStatus === false);
  return foundIndex > -1;
};

const DashboardRightIcon = memo(() => {
  const navigation = useNavigation();
  const {notificationsList} = useSelector(state => state.util);

  const goToNotificationScreen = () => {
    navigation.navigate('Notifications');
  };

  const unseenNotifications = checkForNewNotifications(notificationsList);
  const imagePath = unseenNotifications ?
      require('../../../asserts/Images/NotificationAlert.png') :
      require('../../../asserts/Images/TabBarIcons/NotificationIcon.png');

  return (
      <Pressable
          style={styles.notificationIconWrapper}
          onPress={goToNotificationScreen}
      >
        <Image
            source={imagePath}
            style={styles.notificationIcon}
        />
      </Pressable>
  );
});

export default DashboardRightIcon;
