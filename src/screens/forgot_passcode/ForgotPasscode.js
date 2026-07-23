import React from 'react';
import {StatusBar, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-simple-toast';
import {Button} from '../../components';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

import axiosInstance from '../../helpers/axiosInstance';
import {globalStyles} from '../../helpers/globalStyles';

const styles = StyleSheet.create({
  // fps - Forgot Passcode Screen
  fps: {
    flex: 1,
    // alignItems: 'center',
    padding: 18,
    // backgroundColor: 'red'
  },
  fpsHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 22,
    lineHeight: 26,
    textAlign: 'center',
    color: '#222222',
    marginTop: 40,
  },
  fpsSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: '#333333',
    textAlign: 'center',
    marginTop: 22,
    marginBottom: 30,
  },
});

const ForgotPasscode = ({navigation}) => {
  const {customerId} = useSelector(state => state.userData);

  const handleRedirect = async () => {
    const countryData = JSON.parse(await AsyncStorage.getItem('countryData'));
    const mobileNumber = await AsyncStorage.getItem('mobileNumber');

    axiosInstance.get(
        `https://api.onesurance.co.uk/customer/${customerId}/passcode/action/forgot?id=${customerId}`).
        then(response => {
          console.log(response);
          const {
            status = '',
            customerId = '',
            message = '',
            msisdn = '',
          } = response.data;
          if (status === 'success') {
            navigation.navigate('MobileNumberVerification', {
              countryData,
              mobileNumber,
              customerId,
              from: 'forgotPasscode',
            });
          } else if (message === `This mobile number ${msisdn} used before`) {
            console.log('Already Exist');
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(errors => {
          console.log(errors.response);
          Toast.showWithGravity(error.response.data.message,
              Toast.LONG, Toast.BOTTOM);
        });
  };

  return (
      <View style={[styles.fps, globalStyles.containerColor]}>
        <StatusBar
            backgroundColor="transparent"
            barStyle="light-content"
            translucent={true}
        />
        <Text style={styles.fpsHeading}>Forgot your passcode?</Text>
        <Text style={styles.fpsSubHeading}>Click the button below and receive a
          verification code to reset your passcode.</Text>
        <Button
            text="Reset Passcode"
            onPress={handleRedirect}
        />
      </View>
  );
};

export {ForgotPasscode};
