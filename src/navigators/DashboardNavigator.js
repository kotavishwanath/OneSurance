import React from 'react';
import {Image} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {
  AddBikeInsurance,
  AddBroadbandBills,
  AddCarInsurance,
  AddCriticalIllnessInsurance, 
  AddDrivingLicence,
  AddGapInsurance,
  AddGasElectricityBills,
  AddHealthInsurance,
  AddHomeEmergency,
  AddHomeInsurance,
  AddMortgageInformation,
  AddPassport,
  AddRecoveryPolicy,
  AddWarrantyInsurance,
  BusinessInsurancesDashboard,
  DigitalMonitorNewUser,
  DigitalWallet,
  FinanaceDashboard,
  MotorInsuranceDashboard,
  PropertyInsuranceDashboard,
  SavedPolicies,
  SavedPolicyDetailed,
  UtilityDashboard,
  YourPersonalDetails,
  YourWallet,
} from '../screens';
import DashboardWrapper from '../screens/dashboard/DashboardWrapper';
import HeaderBackgroundImage
  from '../components/header_background_image/HeaderBackgroundImage';
import DashboardLeftIcon
  from '../components/dashboard_left_icon/DashboardLeftIcon';
import DashboardRightIcon
  from '../components/dashboard_right_icon/DashboardRightIcon';
import {globalStyles} from '../helpers/globalStyles';
import motorTopBG from '../../asserts/Images/Motor-Header_Top.png';
import generalHeader from '../../asserts/Images/General_Header.png';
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
import DigitalMonitorWrapper
  from '../screens/digital_monitor/DigitalMonitorWrapper';
import EditPasses from '../screens/edit_passes/EditPasses';
import EditPassDetailed from '../screens/edit_pass_detailed/EditPassDetailed';
import NavigatorAddIcon
  from '../components/navigator_add_icon/NavigatorAddIcon';

const Stack = createStackNavigator();

const DashboardNavigator = () => {
  return (
      <Stack.Navigator>
        <Stack.Screen
            name="Dashboard"
            component={DashboardWrapper}
            options={{
              headerShown: true,
              title: 'Dashboard',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
              headerLeft: () => <DashboardLeftIcon/>,
              headerRight: () => <DashboardRightIcon/>,
            }}
        />
        <Stack.Screen
            name="AddCarInsurance"
            component={AddCarInsurance}
            options={{
              headerShown: true,
              title: 'Vehicle Insurance',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={motorTopBG}
                                             style={globalStyles.fluidWH}/>,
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
              title: 'Bike Insurance',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={motorTopBG}
                                             style={globalStyles.fluidWH}/>,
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
            name="AddHealthInsurance"
            component={AddHealthInsurance}
            options={{
              headerShown: true,
              title: 'Health Insurance',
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
            name="AddHomeInsurance"
            component={AddHomeInsurance}
            options={{
              headerShown: true,
              title: 'Home Insurance',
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
              title: 'Home Emergency',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={PropertyHeader_Square_Top}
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
            name="SavedPolicies"
            component={SavedPolicies}
            options={{
              title: 'Your saved policies',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        <Stack.Screen
            name="SavedPolicyDetailed"
            component={SavedPolicyDetailed}
            options={{
              title: 'Your saved policies',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <HeaderBackgroundImage/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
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
            name="PropertyInsuranceDashboard"
            component={PropertyInsuranceDashboard}
            options={{
              headerShown: true,
              title: '',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image
                  source={PropertyHeader_Square_Top}
                  style={globalStyles.fluidWH}
              />,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
        {/*<Stack.Screen*/}
        {/*    name="HealthInsuranceDashboard"*/}
        {/*    component={HealthInsuranceDashboard}*/}
        {/*    options={{*/}
        {/*      headerShown: true,*/}
        {/*      title: '',*/}
        {/*      headerTitleStyle: globalStyles.asc,*/}
        {/*      headerBackground: () => <Image*/}
        {/*          source={HealthHeader_Square_Top}*/}
        {/*          style={globalStyles.fluidWH}*/}
        {/*      />,*/}
        {/*      headerTintColor: '#fff',*/}
        {/*      headerLeft: () => <NavigatorBackIcon/>,*/}
        {/*      headerRight: () => <NavigatorEmptySpace/>,*/}
        {/*    }}*/}
        {/*/>*/}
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
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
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
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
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
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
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
            name="DigitalMonitorNewUser"
            component={DigitalMonitorNewUser}
            options={{
              headerShown: true,
              title: 'Digital Monitor',
              headerTitleStyle: globalStyles.asc,
              headerBackground: () => <Image source={generalHeader}
                                             style={globalStyles.fluidWH}/>,
              headerTintColor: '#fff',
              headerLeft: () => <NavigatorBackIcon/>,
              headerRight: () => <NavigatorEmptySpace/>,
            }}
        />
      </Stack.Navigator>
  );
};

export default DashboardNavigator;
