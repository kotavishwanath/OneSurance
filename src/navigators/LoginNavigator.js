import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {
  AccountSuccess,
  ConfirmCreatePasscode,
  CreatePasscode,
  ForgotPasscode,
  MobileNumberVerification,
  NewLogin,
} from '../screens';
import {Image} from 'react-native';
import generalHeader from '../../asserts/Images/General_Header.png';
import NavigatorBackIcon
  from '../components/navigator_back_icon/NavigatorBackIcon';
import NavigatorEmptySpace
  from '../components/navigator_empty_space/NavigatorEmptySpace';

const Stack = createStackNavigator();

const LoginNavigator = () => {
  return (
      <Stack.Navigator>
        <Stack.Screen
            // name="Login"
            // component={Login}
            name="NewLogin"
            component={NewLogin}
            options={{
              headerShown: false,
              title: 'Log in to your account',
              headerTitleStyle: {
                alignSelf: 'center',
              },
              headerTintColor: '#fff',
              headerLeft: null,
              headerRight: null,
              headerBackground: () => <Image
                  source={generalHeader}
                  style={{
                    height: '100%',
                    width: '100%',
                  }}
              />,
            }}
        />
        <Stack.Screen
            name="ForgotPasscode"
            component={ForgotPasscode}
            options={{
              headerShown: true,
              title: 'Forgot Passcode',
              headerTitleStyle: {
                alignSelf: 'center',
                // marginLeft: -53,
              },
              headerTintColor: '#fff',
              headerBackground: () => <Image
                  source={generalHeader}
                  style={{
                    height: '100%',
                    width: '100%',
                  }}
              />,
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="MobileNumberVerification"
            component={MobileNumberVerification}
            options={{
              headerShown: true,
              title: 'Forgot Passcode',
              headerTitleStyle: {
                alignSelf: 'center',
                // marginLeft: -53,
              },
              headerTintColor: '#fff',
              headerBackground: () => <Image
                  source={generalHeader}
                  style={{
                    height: '100%',
                    width: '100%',
                  }}
              />,
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="CreatePasscode"
            component={CreatePasscode}
            options={{
              headerShown: true,
              title: 'Forgot Passcode',
              headerTitleStyle: {
                alignSelf: 'center',
                // marginLeft: -53,
              },
              headerTintColor: '#fff',
              headerBackground: () => <Image
                  source={generalHeader}
                  style={{
                    height: '100%',
                    width: '100%',
                  }}
              />,
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="ConfirmCreatePasscode"
            component={ConfirmCreatePasscode}
            options={{
              headerShown: true,
              title: 'Forgot Passcode',
              headerTitleStyle: {
                alignSelf: 'center',
                // marginLeft: -53,
              },
              headerTintColor: '#fff',
              headerBackground: () => <Image
                  source={generalHeader}
                  style={{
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
              title: 'Forgot Passcode',
              headerTitleStyle: {
                alignSelf: 'center',
              },
              headerLeft: null,
              headerTintColor: '#fff',
              headerBackground: () => <Image
                  source={generalHeader}
                  style={{
                    height: '100%',
                    width: '100%',
                  }}
              />,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
      </Stack.Navigator>
  );
};

export default LoginNavigator;
