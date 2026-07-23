import React, {useEffect} from 'react';
import {AppState, Platform} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DashboardNavigator from './DashboardNavigator';
import CategoriesNavigator from './CategoriesNavigator';
import NotificationsNavigator from './NotificationsNavigator';
import MoreOptionsNavigator from './MoreOptionsNavigator';
import DealsNavigator from './DealsNavigator';
import axiosInstance from '../helpers/axiosInstance';
import {UPDATE_USER_DATA} from '../redux/actions/types';
import {getNotificationsList} from '../redux/actions/UtilActions';
import BottomTabNavigatorIcon
  from '../components/bottom_tab_navigator_icon/BottomTabNavigatorIcon';

const BottomTab = createBottomTabNavigator();

const MainNavigator = ({navigation}) => {
  const storeData = useSelector(state => state);
  const {customerId} = useSelector(state => state.userData);
  const {disablePasscode} = useSelector(state => state.util);
  const dispatch = useDispatch();

  const requestUserPermission = async () => {
    const authStatus = await messaging().requestPermission();
    return authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  };

  useEffect(() => {
    getUserData();
    requestUserPermission().then(enabled => {
      if (enabled) {
        // When the application is running, but in the background.
        messaging().onNotificationOpenedApp(remoteMessage => {
          if (remoteMessage && remoteMessage.hasOwnProperty('data')) {
            AsyncStorage.setItem('notificationData',
                JSON.stringify(remoteMessage.data));
          }
        });

        // When the application is opened from a quit state.
        messaging().getInitialNotification().then(remoteMessage => {
          if (remoteMessage && remoteMessage.hasOwnProperty('data')) {
            AsyncStorage.setItem('notificationData',
                JSON.stringify(remoteMessage.data));
          }
        });
      }
    });
    if (disablePasscode === false) navigation.navigate('NewLogin');
    return messaging().onMessage(async remoteMessage => {
      dispatch(getNotificationsList());
    });
  }, []);

  useEffect(() => {
    // navigation.navigate('Login');
    AppState.addEventListener('change', handleAppStateChange);
    return () => AppState.removeEventListener('change', handleAppStateChange);
  }, [disablePasscode]);

  const getUserData = () => {
    axiosInstance.get(
        `/customer/${customerId}?id=${customerId}`).
        then(response => {
          const {status, data} = response;
          if (status === 200 && data) {
            const {
              customerId,
              title,
              firstName,
              lastName,
              emailId,
              dob,
              msisdn,
              lastLoggedIn,
            } = data;
            dispatch({
              type: UPDATE_USER_DATA,
              payload: {
                customerId,
                title,
                firstName,
                lastName,
                emailId,
                dob,
                msisdn,
                lastLoggedIn,
              },
            });
            // dispatch(getNotificationsList());
          }
        }).
        catch(error => {
          console.log(error.response);
        });
  };

  const handleAppStateChange = state => {
    if (state === 'background') {
      console.log(storeData);
      console.log(disablePasscode);
      // navigation.navigate('Login');
      if (disablePasscode === false) navigation.navigate('NewLogin');
    }
  };

  return (
      <BottomTab.Navigator
          initialRouteName="Dashboard"
          // tabBar={props => <CustomTabBar {...props} />}
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: 'rgb(1, 154, 232)',
            tabBarInactiveTintColor: 'gray',
            tabBarLabelPosition: 'below-icon',
            ...Platform.select({
              ios: {
                tabBarItemStyle: {
                  padding: 3,
                },
                tabBarStyle: {
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                },
              },
              android: {
                tabBarItemStyle: {
                  padding: 6,
                },
                tabBarStyle: {
                  height: 60,
                },
              },
            }),
          }}
      >
        <BottomTab.Screen
            name="Dashboard"
            component={DashboardNavigator}
            options={{
              unmountOnBlur: true,
              tabBarIcon: props => <BottomTabNavigatorIcon {...props}
                                                           name="Dashboard"/>,
            }}
        />
        <BottomTab.Screen
            name="Deals"
            component={DealsNavigator}
            options={{
              unmountOnBlur: true,
              tabBarIcon: props => <BottomTabNavigatorIcon {...props}
                                                           name="Deals"/>,
            }}
        />
        <BottomTab.Screen
            name="Categories"
            component={CategoriesNavigator}
            options={{
              unmountOnBlur: true,
              tabBarIcon: props => <BottomTabNavigatorIcon {...props}
                                                           name="Categories"/>,
              tabBarLabel: 'Add policy',
            }}
        />
        <BottomTab.Screen
            name="Notifications"
            component={NotificationsNavigator}
            options={{
              unmountOnBlur: true,
              tabBarIcon: props => <BottomTabNavigatorIcon {...props}
                                                           name="Notifications"/>,
            }}
        />
        <BottomTab.Screen
            name="More"
            component={MoreOptionsNavigator}
            options={{
              unmountOnBlur: true,
              tabBarIcon: props => <BottomTabNavigatorIcon {...props}
                                                           name="More"/>,
            }}
        />
      </BottomTab.Navigator>
  );
};

export default MainNavigator;
