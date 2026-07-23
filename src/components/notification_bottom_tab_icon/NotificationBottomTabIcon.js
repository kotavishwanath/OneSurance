import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import {checkForNewNotifications} from '../../helpers/utils';

const NotificationBottomTabIcon = ({focused, size, iconStyles}) => {
  const {notificationsList} = useSelector(state => state.util);

  const styles = StyleSheet.create({
    bottomTabNotificationWrapper: {
      position: 'relative',
      width: size,
      height: size,
    },
    bottomTabNotificationDot: {
      position: 'absolute',
      width: 10,
      height: 10,
      zIndex: 5,
      borderRadius: 5,
      backgroundColor: 'red',
      top: 3,
      right: 0,
    },
  });

  const unseenNotifications = checkForNewNotifications(notificationsList);

  return (
      <View style={styles.bottomTabNotificationWrapper}>
        {unseenNotifications && <View style={styles.bottomTabNotificationDot}/>}
        <Image
            source={!focused ?
                require(
                    '../../../asserts/Images/TabBarIcons/NotificationsDefault.png') :
                require(
                    '../../../asserts/Images/TabBarIcons/NotificationsSelect.png')}
            style={iconStyles}
        />
      </View>
  );
};

export default NotificationBottomTabIcon;
