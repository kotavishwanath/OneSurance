import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {Button, FloatingLabelTextInput} from '../index';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {UPDATE_MORTGAGE_INFORMATION_ADDRESS} from '../../redux/actions/types';

const MortgageAddressManualEntry = ({onNext, goToStep}) => {
  const [houseNumber, setHouseNumber] = useState('');
  const [streetName, setStreetName] = useState('');
  const [addressLine3, setAddressLine3] = useState('');
  const [townCity, setTownCity] = useState('');
  const [county, setCounty] = useState('');
  const [postcode, setPostcode] = useState('');
  const [country, setCountry] = useState('');

  const handleAddressFields = (attrName, text) => {
    switch (attrName) {
      case 'houseNumber':
        setHouseNumber(text);
        break;
      case 'streetName':
        setStreetName(text);
        break;
      case 'addressLine3':
        setAddressLine3(text);
        break;
      case 'townCity':
        setTownCity(text);
        break;
      case 'county':
        setCounty(text);
        break;
      case 'postcode':
        setPostcode(text);
        break;
      case 'country':
        setCountry(text);
        break;
    }
  };

  const dispatch = useDispatch();
  // const homePostCode = useSelector(state => getHomePostcodeReselector(state));
  const handleAddress = () => {
    var fullAddress = houseNumber + streetName + ',' + addressLine3 + ',' +
        townCity + ',' + county + ',' + postcode + ',' + country;
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_ADDRESS,
      payload: fullAddress,
    });
    onNext();
  };

  const handleSearchAgain = () => {
    goToStep(1);
  };
  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Property address</Text>
        <View style={styles.manualEntryView}>
          <FloatingLabelTextInput
              attrName="houseNumber"
              title="House name or number"
              keyboardType={'default'}
              value={houseNumber}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.manualEntryView}>
          <FloatingLabelTextInput
              attrName="streetName"
              title="Street name"
              keyboardType={'default'}
              value={streetName}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.manualEntryView}>
          <FloatingLabelTextInput
              attrName="addressLine3"
              title="Address line 3    [Optional]"
              keyboardType={'default'}
              value={addressLine3}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.manualEntryView}>
          <FloatingLabelTextInput
              attrName="townCity"
              title="Town / City"
              keyboardType={'default'}
              value={townCity}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.manualEntryView}>
          <FloatingLabelTextInput
              attrName="county"
              title="County"
              keyboardType={'default'}
              value={county}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={[styles.manualEntryView, {width: '70%'}]}>
          <FloatingLabelTextInput
              attrName="postcode"
              title="Postcode"
              keyboardType={'default'}
              value={postcode}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.manualEntryView}>
          <FloatingLabelTextInput
              attrName="country"
              title="Country"
              keyboardType={'default'}
              value={country}
              updateMasterState={handleAddressFields}
          />
        </View>
        <Pressable onPress={handleSearchAgain}>
          <Text style={styles.searchAgain}>Back to Address lookup</Text>
        </Pressable>
        <View style={styles.continueButton}>
          <Button
              buttonStyle={styles.aisoTextInputWrapperRightButton}
              text={'Continue'}
              disabled={false}
              onPress={handleAddress}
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
  manualEntryView: {
    marginTop: 13,
  },
  searchAgain: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 15,
    marginTop: 30,
    color: 'rgb(1,154,232)',
  },
  aisoTextInputWrapperRightButton: {
    width: 250,
    alignSelf: 'center',
  },
  continueButton: {
    marginTop: 30,
  },
});

export {MortgageAddressManualEntry};
