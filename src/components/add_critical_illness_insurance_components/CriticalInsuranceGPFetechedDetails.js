import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {Button} from '../index';
import PropTypes from 'prop-types';

const CriticalInsuranceGPFetechedDetails = ({onNext}) => {
  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Your GP details</Text>
        <Text style={styles.aistSubHeading}>Please provide us more details, and
          help to serve you better and create a great experience.</Text>
        <View style={styles.aistGPDetailsView}>
          <View style={styles.aistGPDetailsLeft}>
            <Icon
                name="ios-car-sport-outline"
                size={32}
                color="#666666"
            />
          </View>
          <View style={styles.aistGPDetailsRight}>
            <Text style={styles.aistGPHeading}>Ringmead Medical Practice</Text>
            <Text style={styles.aistGPSubHeading}>Rings mead (Crowthrone) 54
              Heath Hill Road South Crowthrone, Berkshire RG5 7BN</Text>
            <Text style={styles.aistGPNumber}>T: 01344 208060</Text>
          </View>
        </View>
        <Pressable onPress={onNext}>
          <Text style={[styles.aistAnchorText, {textAlign: 'left'}]}>Search
            again</Text>
        </Pressable>
        <Button
            text={'Continue'}
            buttonStyle={styles.aistButton}
            onPress={onNext}
        />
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
    color: '#222222',
  },
  aistSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: '#000000',
    marginTop: 15,
    //   marginLeft: 5,
  },
  aistAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#019ae8',
    marginTop: 30,
  },
  aistButton: {
    width: 250,
    alignSelf: 'center',
    marginTop: 30,
  },
  aistGPDetailsView: {
    marginTop: 22,
    borderRadius: 6,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
  },
  aistGPDetailsLeft: {
    width: 32,
    // backgroundColor:'red',
    marginTop: 16,
    marginHorizontal: 22,
  },
  aistGPDetailsRight: {
    flex: 1,
  },
  aistGPHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#000000',
    marginTop: 16,
  },
  aistGPSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    color: 'rgb(102, 102, 102)',
    width: 200,
  },
  aistGPNumber: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    color: 'rgb(1, 154, 232)',
    marginBottom: 19,
  },
});

CriticalInsuranceGPFetechedDetails.propTypes = {
  onNext: PropTypes.func,
  goToStep: PropTypes.func,
};

export {CriticalInsuranceGPFetechedDetails};
