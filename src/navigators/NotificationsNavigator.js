import React from 'react';
import {Image, View} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {Notifications, SavedPolicyDetailed} from '../screens';
import {globalStyles} from '../helpers/globalStyles';
import CategoryHeader from '../../asserts/Images/CategoryHeader.png';

const Stack = createStackNavigator();

const NotificationsNavigator = () => {
  return (
      <Stack.Navigator>
        <Stack.Screen
            name="Notifications"
            component={Notifications}
            options={{
              headerShown: true,
              title: '',
              headerLeft: null,
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={CategoryHeader}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
            }}
        />
        <Stack.Screen
            name="NFPolicyDetailed"
            component={SavedPolicyDetailed}
            options={{
              headerShown: true,
              title: 'Policy Details',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={CategoryHeader}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
              headerRight: () => <View style={{flex: 1, width: 50}}/>,
            }}
        />
      </Stack.Navigator>
  );
};

export default NotificationsNavigator;
