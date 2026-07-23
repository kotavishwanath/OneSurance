import React, {memo} from 'react';
import {Image} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import NotificationBottomTabIcon
  from '../notification_bottom_tab_icon/NotificationBottomTabIcon';

const BottomTabNavigatorIcon = memo(({name, focused, color, size}) => {
  const iconStyles = {
    width: size,
    height: size,
    resizeMode: 'contain',
  };

  switch (name) {
    case 'Dashboard':
      return (
          <Image
              source={!focused ?
                  require(
                      '../../../asserts/Images/TabBarIcons/HomeDefault.png') :
                  require('../../../asserts/Images/TabBarIcons/HomeSelect.png')}
              style={iconStyles}
          />
      );
    case 'Deals':
      return (
          <Image
              source={!focused ?
                  require(
                      '../../../asserts/Images/TabBarIcons/DealsDefault.png') :
                  require(
                      '../../../asserts/Images/TabBarIcons/DealsSelect.png')}
              style={iconStyles}
          />
      );
    case 'Categories':
      return (
          <Ionicons
              name="ios-add-circle-outline"
              size={size + 5}
              color={color}
          />
      );
    case 'Notifications':
      return (
          <NotificationBottomTabIcon
              focused={focused}
              size={size}
              iconStyles={iconStyles}
          />
      );
    case 'More':
      return (
          <Image
              source={!focused ?
                  require(
                      '../../../asserts/Images/TabBarIcons/MoreDefault.png') :
                  require('../../../asserts/Images/TabBarIcons/MoreSelect.png')}
              style={iconStyles}
          />
      );
  }
});

export default BottomTabNavigatorIcon;
