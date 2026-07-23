import React from 'react';
import {Image} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {
  ChangePasscodeConfirmation,
  ChangeRenterPasscode,
  ChangeYourPasscode,
} from '../screens';
import {globalStyles} from '../helpers/globalStyles';
import generalHeader from '../../asserts/Images/General_Header.png';
import NavigatorBackIcon
  from '../components/navigator_back_icon/NavigatorBackIcon';
import NavigatorEmptySpace
  from '../components/navigator_empty_space/NavigatorEmptySpace';

const Stack = createStackNavigator();

const UpdatePasscodeNavigator = () => {
  return (
      <Stack.Navigator>
        <Stack.Screen
            name="ChangeYourPasscode"
            component={ChangeYourPasscode}
            options={{
              headerShown: true,
              title: 'Change Your Passcode',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="ChangeRenterPasscode"
            component={ChangeRenterPasscode}
            options={{
              headerShown: true,
              title: 'Change Your Passcode',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="ChangePasscodeConfirmation"
            component={ChangePasscodeConfirmation}
            options={{
              headerShown: true,
              title: 'Change Your Passcode',
              headerLeft: null,
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
            }}
        />
      </Stack.Navigator>
  );
};

export default UpdatePasscodeNavigator;
