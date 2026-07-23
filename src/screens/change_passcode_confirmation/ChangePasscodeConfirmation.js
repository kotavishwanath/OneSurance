import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {Button} from '../../components';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import correct
  from '../../../asserts/Images/icons/Correct/iOS-Tick-Icon_Big.png';
import {globalStyles} from '../../helpers/globalStyles';

const ChangePasscodeConfirmation = ({navigation}) => {
  const redirectToProfileOptionsScreen = () => {
    navigation.navigate('ProfileOptions');
  };
  return (
      <View style={[styles.acs, globalStyles.containerColor]}>
        <View style={globalStyles.aic}>
          <Image source={correct} style={styles.acsIcon}/>
        </View>
        <Text style={styles.acsHeading}>Your passcode has been now successfully
          updated.</Text>
        <Text style={styles.acsSubHeading}>Now you can add all your details and
          manage your preferences.</Text>
        <Button
            text="Success"
            onPress={redirectToProfileOptionsScreen}
        />
      </View>
  );
};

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

export {ChangePasscodeConfirmation};
