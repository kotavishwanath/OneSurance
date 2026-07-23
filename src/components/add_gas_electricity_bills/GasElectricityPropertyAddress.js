import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Button} from '../index';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

const GasElectricityPropertyAddress = ({onNext}) => {
  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Property address</Text>
        <View style={styles.addressView}>
          <Text style={styles.addressText}>11, Braddock Court,Basignstoke, RG21
            6AS</Text>
        </View>
        <Pressable onPress={onNext}>
          <Text style={styles.searchAgain}>Search for the property address
            again</Text>
        </Pressable>
        <View style={styles.continueButton}>
          <Button
              buttonStyle={styles.aisoTextInputWrapperRightButton}
              text={'Continue'}
              disabled={false}
              onPress={onNext}
          />
        </View>
      </View>
  );
};

const styles = StyleSheet.create({
  // aist - Add insurance screen One
  aist: {
    marginTop: 40,
  },
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: 'rgb(34,34,34)',
  },
  addressView: {
    marginTop: 9,
    backgroundColor: '#ffffff',
    borderRadius: 6,
  },
  addressText: {
    marginVertical: 21,
    width: '60%',
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 18,
    lineHeight: 24,
    marginLeft: 16,
  },
  searchAgain: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 15,
    marginTop: 16,
    color: 'rgb(1,154,232)',
  },
  aisoTextInputWrapperRightButton: {
    width: 250,
    alignSelf: 'center',
  },
  continueButton: {
    marginTop: 58,
  },
});

export {GasElectricityPropertyAddress};
