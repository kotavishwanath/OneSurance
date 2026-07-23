import {Image} from 'react-native';
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {
  AgreeTerms,
  EditMobileNumber,
  Landing,
  MobileNumber,
  MobileNumberVerification,
} from '../screens';
import generalHeader from '../../asserts/Images/General_Header.png';
import NavigatorBackIcon
  from '../components/navigator_back_icon/NavigatorBackIcon';
import NavigatorEmptySpace
  from '../components/navigator_empty_space/NavigatorEmptySpace';

const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
      <Stack.Navigator screenOptions={{animationEnabled: true}}>
        <Stack.Screen
            name="Landing"
            component={Landing}
            options={{
              headerShown: false,
              headerTitle: 'Back',
            }}
        />
        <Stack.Screen
            name="AgreeTerms"
            component={AgreeTerms}
            options={{
              headerShown: true,
              title: 'Your data is safe with us',
              headerTintColor: '#fff',
              headerTitleStyle: {alignSelf: 'center'},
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
            name="MobileNumber"
            component={MobileNumber}
            options={{
              headerShown: true,
              title: 'Sign up to your account',
              headerTintColor: '#fff',
              headerTitleStyle: {alignSelf: 'center'},
              headerBackground: () => <Image source={generalHeader} style={{
                height: '100%',
                width: '100%',
              }}/>,
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="EditMobileNumber"
            component={EditMobileNumber}
            options={{
              headerShown: true,
              title: 'Sign up to your account',
              headerTintColor: '#fff',
              headerTitleStyle: {alignSelf: 'center'},
              headerBackground: () => <Image source={generalHeader} style={{
                height: '100%',
                width: '100%',
              }}/>,
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="MobileNumberVerification"
            component={MobileNumberVerification}
            options={{
              headerShown: true,
              title: 'Sign up to your account',
              headerTintColor: '#fff',
              headerTitleStyle: {alignSelf: 'center'},
              headerBackground: () => <Image source={generalHeader} style={{
                height: '100%',
                width: '100%',
              }}/>,
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
      </Stack.Navigator>
  );
};

export default AuthNavigator;
