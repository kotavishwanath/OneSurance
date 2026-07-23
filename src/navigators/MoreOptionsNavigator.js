import React from 'react';
import {Image} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import UpdatePhoneNumberNavigator from './UpdatePhoneNumberNavigator';
import UpdatePasscodeNavigator from './UpdatePasscodeNavigator';
import SavedAddressNavigator from './SavedAddressNavigator';
import {
  ApplicationSettings,
  DigitalMonitorNewUser,
  More,
  ProfileOptions,
  YourPersonalDetails,
  YourWallet,
  DigitalWallet,
  AddPassport,
  AddDrivingLicence,
} from '../screens';
import {globalStyles} from '../helpers/globalStyles';
import HeaderBackgroundImage
  from '../components/header_background_image/HeaderBackgroundImage';
import generalHeader from '../../asserts/Images/General_Header.png';
import DigitalMonitorRightIcon
  from '../components/digital_monitor_right_icon/DigitalMonitorRightIcon';
import NavigatorBackIcon
  from '../components/navigator_back_icon/NavigatorBackIcon';
import NavigatorEmptySpace
  from '../components/navigator_empty_space/NavigatorEmptySpace';
import DigitalMonitorWrapper
  from '../screens/digital_monitor/DigitalMonitorWrapper';
import NavigatorAddIcon
  from '../components/navigator_add_icon/NavigatorAddIcon';
import EditPasses from '../screens/edit_passes/EditPasses';
import EditPassDetailed from '../screens/edit_pass_detailed/EditPassDetailed';

const Stack = createStackNavigator();

const MoreOptionsNavigator = () => {
  return (
      <Stack.Navigator>
        <Stack.Screen
            name="More"
            component={More}
            options={{
              headerShown: true,
              title: '',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
            }}
        />
        <Stack.Screen
            name="ProfileOptions"
            component={ProfileOptions}
            options={{
              headerShown: true,
              title: 'Your Profile',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="UpdatePhoneNumberNavigator"
            component={UpdatePhoneNumberNavigator}
            options={{
              headerShown: false,
            }}
        />
        <Stack.Screen
            name="UpdatePasscodeNavigator"
            component={UpdatePasscodeNavigator}
            options={{
              headerShown: false,
            }}
        />
        <Stack.Screen
            name="SavedAddressNavigator"
            component={SavedAddressNavigator}
            options={{
              headerShown: false,
            }}
        />
        <Stack.Screen
            name="YourPersonalDetails"
            component={YourPersonalDetails}
            options={{
              headerShown: true,
              title: 'Your Personal Details',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="ApplicationSettings"
            component={ApplicationSettings}
            options={{
              headerShown: true,
              title: 'App Settings',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="DigitalMonitor"
            component={DigitalMonitorWrapper}
            options={{
              headerShown: true,
              title: 'Digital Monitor',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerRight: () => <DigitalMonitorRightIcon/>,
            }}
        />
        <Stack.Screen
            name="DigitalMonitorNewUser"
            component={DigitalMonitorNewUser}
            options={{
              headerShown: true,
              title: 'Digital Monitor',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              // headerRight: () => <DigitalMonitorRightIcon/>,
            }}
        />
        <Stack.Screen
            name="YourWallet"
            component={YourWallet}
            options={{
              headerShown: true,
              title: 'Your Wallet',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorAddIcon/>,
            }}
        />
        <Stack.Screen
            name="EditPasses"
            component={EditPasses}
            options={{
              headerShown: true,
              title: 'Edit Passes',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="EditPassDetailed"
            component={EditPassDetailed}
            options={{
              headerShown: true,
              title: 'Edit Pass',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="DigitalWallet"
            component={DigitalWallet}//DigitalWalletWithNoCards DigitalWallet
            options={{
              headerShown: true,
              title: '',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddPassport"
            component={AddPassport}
            options={{
              headerShown: true,
              title: 'Add Passport',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddDrivingLicence"
            component={AddDrivingLicence}
            options={{
              headerShown: true,
              title: 'Add Driving Licence',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
      </Stack.Navigator>
  );
};

export default MoreOptionsNavigator;
