import React from 'react';
import {Image} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {
  AddBikeInsurance,
  AddBroadbandBills,
  AddCarInsurance,
  AddCriticalIllnessInsurance,
  AddGapInsurance,
  AddGasElectricityBills,
  AddHealthInsurance,
  AddHomeEmergency,
  AddHomeInsurance,
  AddMortgageInformation,
  AddRecoveryPolicy,
  AddWarrantyInsurance,
  BusinessInsurancesDashboard,
  FinanaceDashboard,
  HealthInsuranceDashboard,
  MotorInsuranceDashboard,
  PropertyInsuranceDashboard,
  UtilityDashboard,
  Wallet,
} from '../screens';
import {globalStyles} from '../helpers/globalStyles';
import CategoryHeader from '../../asserts/Images/CategoryHeader.png';
import motorTopBG from '../../asserts/Images/Motor-Header_Top.png';
import PropertyHeader_Square_Top
  from '../../asserts/Images/Insurances/PropertyInsurances/Properties-Header_Top.png';
import HealthHeader_Square_Top
  from '../../asserts/Images/HealthHeader_Square_Top.png';
import BusinessHeader_Square_Top
  from '../../asserts/Images/BusinessHeader_Square_Top.png';
import FinanceHeader_Square_Top
  from '../../asserts/Images/Insurances/Finances/Finance-Header_Top.png';
import UtilitiesHeader_Square_Top
  from '../../asserts/Images/Insurances/Utilities/Utilities-Header_Top.png';
import NavigatorBackIcon
  from '../components/navigator_back_icon/NavigatorBackIcon';
import NavigatorEmptySpace
  from '../components/navigator_empty_space/NavigatorEmptySpace';

const Stack = createStackNavigator();

const CategoriesNavigator = () => {
  return (
      <Stack.Navigator initialRouteName="Wallet">
        <Stack.Screen
            name="Wallet"
            component={Wallet}
            options={{
              headerShown: true,
              title: '',
              headerLeft: null,
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={CategoryHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
            }}
        />
        <Stack.Screen
            name="MotorInsuranceDashboard"
            component={MotorInsuranceDashboard}
            options={{
              headerShown: true,
              title: '',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={motorTopBG}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddCarInsurance"
            component={AddCarInsurance}
            options={{
              headerShown: true,
              title: 'Add Vehicle Insurance',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={motorTopBG}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddBikeInsurance"
            component={AddBikeInsurance}
            options={{
              headerShown: true,
              title: 'Add Bike Insurance',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={motorTopBG}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddRecoveryPolicy"
            component={AddRecoveryPolicy}
            options={{
              headerShown: true,
              title: 'Add Recovery Policy',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={motorTopBG}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddGapInsurance"
            component={AddGapInsurance}
            options={{
              headerShown: true,
              title: 'Add Gap Insurance',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={motorTopBG}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddWarrantyInsurance"
            component={AddWarrantyInsurance}
            options={{
              headerShown: true,
              title: 'Add Warranty Insurance',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={motorTopBG}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="PropertyInsuranceDashboard"
            component={PropertyInsuranceDashboard}
            options={{
              headerShown: true,
              title: '',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={PropertyHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddHomeInsurance"
            component={AddHomeInsurance}
            options={{
              headerShown: true,
              title: 'Add Home Insurance',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={PropertyHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddHomeEmergency"
            component={AddHomeEmergency}
            options={{
              headerShown: true,
              title: 'Add Home Emergency',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={PropertyHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddMortgageInformation"
            component={AddMortgageInformation}
            options={{
              headerShown: true,
              title: 'Add Mortgage Information',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={PropertyHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="HealthInsuranceDashboard"
            component={HealthInsuranceDashboard}
            options={{
              headerShown: true,
              title: '',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={HealthHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddHealthInsurance"
            component={AddHealthInsurance}
            options={{
              headerShown: true,
              title: 'Add Health Insurance',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={HealthHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddCriticalIllnessInsurance"
            component={AddCriticalIllnessInsurance}
            options={{
              headerShown: true,
              title: 'Add Critical Illness Insurance',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={HealthHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="BusinessInsurancesDashboard"
            component={BusinessInsurancesDashboard}
            options={{
              headerShown: true,
              title: '',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={BusinessHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
            }}
        />
        <Stack.Screen
            name="FinanaceDashboard"
            component={FinanaceDashboard}
            options={{
              headerShown: true,
              title: '',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={FinanceHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
            }}
        />
        <Stack.Screen
            name="UtilityDashboard"
            component={UtilityDashboard}
            options={{
              headerShown: true,
              title: '',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={UtilitiesHeader_Square_Top}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddGasElectricityBills"
            component={AddGasElectricityBills}
            options={{
              headerShown: true,
              title: 'Add Gas & Electricity',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={UtilitiesHeader_Square_Top}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="AddBroadbandBills"
            component={AddBroadbandBills}
            options={{
              headerShown: true,
              title: 'Add TIP Bill',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={UtilitiesHeader_Square_Top}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
      </Stack.Navigator>
  );
};

export default CategoriesNavigator;
