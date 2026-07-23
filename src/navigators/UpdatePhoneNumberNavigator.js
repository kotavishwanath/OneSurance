import React from 'react';
import {Image} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {
  EditMobileNumber,
  UpdatedNumberVerification,
  UpdatePhoneNumber,
} from '../screens';
import {globalStyles} from '../helpers/globalStyles';
import generalHeader from '../../asserts/Images/General_Header.png';
import NavigatorBackIcon
  from '../components/navigator_back_icon/NavigatorBackIcon';
import NavigatorEmptySpace
  from '../components/navigator_empty_space/NavigatorEmptySpace';

const Stack = createStackNavigator();

const UpdatePhoneNumberNavigator = () => {
  return (
      <Stack.Navigator>
        <Stack.Screen
            name="UpdatePhoneNumber"
            component={UpdatePhoneNumber}
            options={{
              headerShown: true,
              title: 'Update Phone Number',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="UpdatedNumberVerification"
            component={UpdatedNumberVerification}
            options={{
              headerShown: true,
              title: 'Update Phone Number',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="EditMobileNumber"
            component={EditMobileNumber}
            options={{
              headerShown: true,
              title: 'Update Phone Number',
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

export default UpdatePhoneNumberNavigator;
