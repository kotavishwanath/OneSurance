import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AppLoading} from '../screens';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';
import PasscodeNavigator from './PasscodeNavigator';
import LoginNavigator from './LoginNavigator';
import {
  UPDATE_USER_LOGIN_STATUS,
  UPDATE_USER_PASSCODE_STATUS,
  UPDATE_USER_PASSCODE_STATUS_AND_LOGIN_STATUS,
} from '../redux/actions/types';

const RootStack = createStackNavigator();

const AppNavigator = () => {
  const [loading, setLoading] = useState(true);
  const {isUserLoggedIn, isPasscodeSet} = useSelector(state => state.util);
  const dispatch = useDispatch();

  useEffect(() => {
    bootstrapAsync();
  }, []);

  const bootstrapAsync = async () => {
    let token = '', passcode = '';
    try {
      token = await AsyncStorage.getItem('sessiontoken');
      passcode = await AsyncStorage.getItem('passcode');
    } catch (e) {
      console.log(e);
    }

    if (token && passcode) {
      dispatch({
        type: UPDATE_USER_PASSCODE_STATUS_AND_LOGIN_STATUS,
        payload: {
          isUserLoggedIn: true,
          isPasscodeSet: true,
        },
      });
    } else if (token) {
      dispatch({
        type: UPDATE_USER_LOGIN_STATUS,
        payload: true,
      });
    } else if (passcode) {
      dispatch({
        type: UPDATE_USER_PASSCODE_STATUS,
        payload: true,
      });
    }
    setLoading(false);
  };

  return (
      <NavigationContainer>
        <RootStack.Navigator
            screenOptions={{
              headerShown: false,
              animationEnabled: false,
              presentation: 'modal',
            }}
        >
          {
            loading ?
                <RootStack.Screen
                    name="AppLoading"
                    component={AppLoading}
                /> : (
                    isUserLoggedIn ?
                        (
                            isPasscodeSet ? (
                                <RootStack.Screen
                                    name="MainStackScreen"
                                    component={MainNavigator}
                                />
                            ) : (
                                <RootStack.Screen
                                    name="CreatePasscode"
                                    component={PasscodeNavigator}
                                />
                            )
                        ) : <RootStack.Screen
                            name="AuthStackScreen"
                            component={AuthNavigator}
                        />
                )
          }
          <RootStack.Screen
              // name="Login"
              name="NewLogin"
              component={LoginNavigator}
              options={{animationEnabled: true}}
          />
        </RootStack.Navigator>
      </NavigationContainer>
  );
};

export default AppNavigator;
