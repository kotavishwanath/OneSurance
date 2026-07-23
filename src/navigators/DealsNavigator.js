import React from 'react';
import {Image} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {Search} from '../screens';
import {globalStyles} from '../helpers/globalStyles';
import generalHeader from '../../asserts/Images/General_Header.png';

const Stack = createStackNavigator();

const DealsNavigator = () => {
  return (
      <Stack.Navigator>
        <Stack.Screen
            name="Deals"
            component={Search}
            options={{
              headerShown: true,
              title: 'Deals',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={generalHeader}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
            }}
        />
      </Stack.Navigator>
  );
};

export default DealsNavigator;
