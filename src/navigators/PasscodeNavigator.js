import {Image} from 'react-native';
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {
  AccountSuccess,
  ConfirmCreatePasscode,
  CreatePasscode,
  WelcomeToYourAccount,
} from '../screens';
import generalHeader from '../../asserts/Images/General_Header.png';
import dashboardHeader from '../../asserts/Images/DashboardHeader.png';
import NavigatorBackIcon
  from '../components/navigator_back_icon/NavigatorBackIcon';
import NavigatorEmptySpace
  from '../components/navigator_empty_space/NavigatorEmptySpace';

const Stack = createStackNavigator();

const PasscodeNavigator = () => {
  return (
      <Stack.Navigator screenOptions={{animationEnabled: true}}>
        <Stack.Screen
            name="CreatePasscode"
            component={CreatePasscode}
            options={{
              headerShown: true,
              title: 'Sign up to your account',
              headerTintColor: '#fff',
              headerLeft: null,
              headerTitleStyle: {alignSelf: 'center'},
              headerBackground: () => <Image source={generalHeader} style={{
                height: '100%',
                width: '100%',
              }}/>,
            }}
        />
        <Stack.Screen
            name="ConfirmCreatePasscode"
            component={ConfirmCreatePasscode}
            options={{
              headerShown: true,
              title: 'Sign up to your account',
              headerTintColor: '#fff',
              headerTitleStyle: {alignSelf: 'center'},
              headerBackground: () => <Image source={generalHeader} style={{
                height: '100%',
                width: '100%',
              }}
              />,
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AccountSuccess"
            component={AccountSuccess}
            options={{
              headerShown: true,
              title: 'Sign up to your account',
              headerTintColor: '#fff',
              headerLeft: null,
              headerTitleStyle: {alignSelf: 'center'},
              headerBackground: () => <Image source={generalHeader} style={{
                height: '100%',
                width: '100%',
              }}/>,
            }}
        />
        <Stack.Screen
            name="WelcomeToYourAccount"
            component={WelcomeToYourAccount}
            options={{
              headerShown: true,
              title: 'Welcome to your account',
              headerTintColor: '#fff',
              headerLeft: null,
              headerTitleStyle: {alignSelf: 'center'},
              headerBackground: () => <Image source={dashboardHeader} style={{
                height: '100%',
                width: '100%',
              }}/>,
            }}
        />
      </Stack.Navigator>
  );
};

export default PasscodeNavigator;
