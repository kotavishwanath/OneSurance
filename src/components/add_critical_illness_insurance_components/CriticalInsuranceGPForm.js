import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {Button, FloatingLabelTextInput} from '../index';
import {ScrollView} from 'react-native-gesture-handler';

const CriticalInsuranceGPForm = (props) => {
  const [houseNumber, setHouseNumber] = useState('');
  const [streetName, setStreetName] = useState('');
  const [addressLine3, setAddressLine3] = useState('');
  const [townCity, setTownCity] = useState('');
  const [county, setCounty] = useState('');
  const [postcode, setPostcode] = useState('');
  const [country, setCountry] = useState('');

  const handleHouseNumberChange = (attrName, value) => {
    setHouseNumber(value);
  };
  const handleStreetNameChange = (attrName, value) => {
    setStreetName(value);
  };
  const handleAdressLine3Change = (attrName, value) => {
    setAddressLine3(value);
  };
  const handleTownCityChange = (attrName, value) => {
    setTownCity(value);
  };
  const handleCountyChange = (attrName, value) => {
    setCounty(value);
  };
  const handlePostcodeChange = (attrName, value) => {
    setPostcode(value);
  };
  const handleCountryChange = (attrName, value) => {
    setCountry(value);
  };
  const onNext = () => {
    props.navigation.navigate('HealthInsuranceGPFetechedDetails');
  };
  return (
      <ScrollView>
        <View style={styles.aist}>
          <Text style={styles.aistHeading}>Your GP details</Text>
          <Text style={styles.aistSubHeading}>Please provide us more details,
            and help to serve you better and create a great experience.</Text>
          <View style={{marginTop: 20}}>
            <FloatingLabelTextInput
                attrName="houseNumber"
                title="House name or number"
                keyboardType={'default'}
                value={houseNumber}
                updateMasterState={handleHouseNumberChange}
            />
          </View>
          <View style={{marginTop: 15}}>
            <FloatingLabelTextInput
                attrName="streetName"
                title="Street name"
                keyboardType={'default'}
                value={streetName}
                updateMasterState={handleStreetNameChange}
            />
          </View>
          <View style={{marginTop: 15}}>
            <FloatingLabelTextInput
                attrName="addressLine3"
                title="Address line 3    [Optional]"
                keyboardType={'default'}
                value={addressLine3}
                updateMasterState={handleAdressLine3Change}
            />
          </View>
          <View style={{marginTop: 15}}>
            <FloatingLabelTextInput
                attrName="townCity"
                title="Town / City"
                keyboardType={'default'}
                value={townCity}
                updateMasterState={handleTownCityChange}
            />
          </View>
          <View style={{marginTop: 15}}>
            <FloatingLabelTextInput
                attrName="county"
                title="County"
                keyboardType={'default'}
                value={county}
                updateMasterState={handleCountyChange}
            />
          </View>
          <View style={{marginTop: 15, width: '60%'}}>
            <FloatingLabelTextInput
                attrName="postcode"
                title="Postcode"
                keyboardType={'default'}
                value={postcode}
                updateMasterState={handlePostcodeChange}
            />
          </View>
          <View style={{marginTop: 15}}>
            <FloatingLabelTextInput
                attrName="country"
                title="Country"
                keyboardType={'default'}
                value={country}
                updateMasterState={handleCountryChange}
            />
          </View>
          <Pressable onPress={onNext}>
            <Text style={[styles.aistAnchorText, {textAlign: 'left'}]}>Enter
              address manually</Text>
          </Pressable>
          <Button
              text={'Continue'}
              buttonStyle={styles.aistButton}
              onPress={onNext}
          />
          <Pressable onPress={onNext}>
            <Text style={styles.aistAnchorText}>Skip this step</Text>
          </Pressable>
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  // aist - Add insurance screen One
  aist: {
    marginTop: 40,
    marginHorizontal: 17,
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
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 15,
    lineHeight: 24,
    // color: Platform.OS === 'ios' ? '#019ae8' : '#8660a5',
    color: 'rgb(9, 51, 82)',
    marginTop: 30,
  },
  aistButton: {
    width: 250,
    alignSelf: 'center',
    marginTop: 30,
  },
});

export {CriticalInsuranceGPForm};
