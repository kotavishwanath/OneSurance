import React from 'react';
import {Image} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {AddNewAddress, EditAddress, SavedAddress} from '../screens';
import {globalStyles} from '../helpers/globalStyles';
import generalHeader from '../../asserts/Images/General_Header.png';
import SavedAddressRightIcon
  from '../components/saved_address_right_icon/SavedAddressRightIcon';
import NavigatorBackIcon
  from '../components/navigator_back_icon/NavigatorBackIcon';

const Stack = createStackNavigator();

const SavedAddressNavigator = () => {
  return (
      <Stack.Navigator>
        <Stack.Screen
            name="SavedAddress"
            component={SavedAddress}
            options={{
              headerShown: true,
              title: 'Your saved address',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerRight: () => <SavedAddressRightIcon/>,
              headerLeft: () => <NavigatorBackIcon/>,
            }}
        />
        <Stack.Screen
            name="AddNewAddress"
            component={AddNewAddress}
            options={{
              headerShown: true,
              title: 'Add new address',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              // headerRight: () => <SavedAddressRightIcon/>
            }}
        />
        <Stack.Screen
            name="EditAddress"
            component={EditAddress}
            options={{
              headerShown: true,
              title: 'Edit Address',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              // headerRight: () => <SavedAddressRightIcon/>
            }}
        />
      </Stack.Navigator>
  );
};

export default SavedAddressNavigator;
