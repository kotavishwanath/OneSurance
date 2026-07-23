import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {Button} from '../../components';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import correct
  from '../../../asserts/Images/icons/Correct/iOS-Tick-Icon_Big.png';
import {globalStyles} from '../../helpers/globalStyles';

const styles = StyleSheet.create({
  // acs - Account success screen
  acs: {
    flexGrow: 1,
    // alignItems: 'center',
    padding: 18,
  },
  acsIcon: {
    marginTop: 40,
    width: 72,
    height: 72,
  },
  acsHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 22,
    lineHeight: 26,
    color: '#222222',
    textAlign: 'center',
    marginTop: 40,
  },
  acsSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 20,
    color: '#333333',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
});

const AccountSuccess = ({navigation, route}) => {
  const from = route.params ? route.params.from : '';

  const redirectToWelcomeScreen = () => {
    if (from === 'forgotPasscode') {
      navigation.pop();
      navigation.pop();
      navigation.pop();
      navigation.pop();
      navigation.pop();
      navigation.pop();
    } else navigation.navigate('WelcomeToYourAccount');
  };

  return (
      <View style={[styles.acs, globalStyles.containerColor]}>
        <View style={{alignItems: 'center'}}>
          <Image source={correct} style={styles.acsIcon}/>
        </View>
        <Text style={styles.acsHeading}>{from === 'forgotPasscode' ?
            'You’re all set!' :
            'Your account has been now successfully created.'}</Text>
        <Text style={styles.acsSubHeading}>{from === 'forgotPasscode' ?
            'Your passcode is reset successfully. Proceed to view the app dashboard' :
            'Now you can add all your details and manage your preferences.'}</Text>
        <Button
            text="Continue To Dashboard"
            onPress={redirectToWelcomeScreen}
        />
      </View>
  );
};

export {AccountSuccess};
