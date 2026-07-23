import React, {useEffect, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import {FloatingLabelTextInput} from '../../components';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const EditAddress = ({navigation, route}) => {
  const [houseNumber, setHouseNumber] = useState('');
  const [streetName, setStreetName] = useState('');
  const [addressLine3, setAddressLine3] = useState('');
  const [townCity, setTownCity] = useState('');
  const [county, setCounty] = useState('');
  const [postcode, setPostcode] = useState('');
  const [country, setCountry] = useState('');
  const [defaultAddress, setDefaultAddress] = useState(false);

  const {customerId} = useSelector(state => state.userData);

  useEffect(() => {
    console.log(route.params.address);
    const {
      city,
      country: tempCountry,
      postcode: tempPostcode,
      county: tempCounty,
      houseNumber: tempHouseNumber,
      line3,
      streetName: tempStreetName,
      defaultAddress: tempDefaultaddress,
    } = route.params.address;
    setHouseNumber(tempHouseNumber);
    setStreetName(tempStreetName);
    setTownCity(city);
    setAddressLine3(line3);
    setCountry(tempCounty);
    setPostcode(tempPostcode);
    setCountry('United Kingdom');
    setDefaultAddress(tempDefaultaddress);
  }, []);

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

  const handleAddress = () => {
    const data = {
      'houseNumber': houseNumber,
      'streetName': streetName,
      'line3': addressLine3,
      'city': townCity,
      'county': county,
      'postcode': postcode,
      'country': 'UK',
      'defaultAddress': defaultAddress,
    };
    axiosInstance.put(
        `https://api.onesurance.co.uk/customer/${customerId}/address?id=${customerId}`,
        JSON.stringify(data)).
        then(response => {
          console.log(response);
          const {status} = response;
          if (status === 200) {
            navigation.navigate('SavedAddress');
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          console.log(error.response);
          Toast.showWithGravity(
              error.response.data.message, Toast.LONG,
              Toast.BOTTOM);
        });
  };

  const handleDefaultAddress = () => {
    setDefaultAddress(previousState => !previousState);
  };

  return (
      <ScrollView style={globalStyles.containerColor}>
        <View style={styles.houseNumberText}>
          <FloatingLabelTextInput
              attrName="houseNumber"
              title="House name or number"
              keyboardType={'default'}
              value={houseNumber}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.marginsView}>
          <FloatingLabelTextInput
              attrName="streetName"
              title="Street name"
              keyboardType={'default'}
              value={streetName}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.marginsView}>
          <FloatingLabelTextInput
              attrName="addressLine3"
              title="Address line 3  [Optional]"
              keyboardType={'default'}
              value={addressLine3}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.marginsView}>
          <FloatingLabelTextInput
              attrName="townCity"
              title="Town / City"
              keyboardType={'default'}
              value={townCity}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.marginsView}>
          <FloatingLabelTextInput
              attrName="county"
              title="County"
              keyboardType={'default'}
              value={county}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={[styles.marginsView, {width: '60%'}]}>
          <FloatingLabelTextInput
              attrName="postcode"
              title="Postcode"
              keyboardType={'default'}
              value={postcode}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.marginsView}>
          <FloatingLabelTextInput
              attrName="country"
              title="Country"
              keyboardType={'default'}
              value={country}
              updateMasterState={handleAddressFields}
          />
        </View>
        <View style={styles.defaultAddressCheck}>
          <Pressable onPress={handleDefaultAddress}>
            {
              defaultAddress ?
                  <Feather name="check-square" size={20}
                           style={styles.unCheckIcon}/> :
                  <Feather name="square" size={20} style={styles.unCheckIcon}/>
            }
          </Pressable>
          <Text style={styles.defaultAddressText}>Set this as my default
            address</Text>
        </View>
        <View style={[globalStyles.jcc, globalStyles.aic]}>
          <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={[
                'rgba(87,57,106,1)',
                'rgba(23,52,86,1)',
              ]}
              style={styles.findAddressButton}
          >
            <Pressable onPress={handleAddress}>
              <Text style={styles.findText}>Save address</Text>
            </Pressable>
          </LinearGradient>
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  houseNumberText: {
    marginTop: 21,
    marginHorizontal: 18,
  },
  marginsView: {
    marginTop: 15,
    marginHorizontal: 18,
  },
  findAddressButton: {
    width: '90%',
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 23,
    marginTop: 53,
  },
  findText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 16,
    color: '#ffffff',
  },
  defaultAddressCheck: {
    flexDirection: 'row',
    marginTop: 27,
    marginHorizontal: 18,
    alignItems: 'center',
  },
  unCheckIcon: {
    color: 'rgb(1, 154, 232)',
    backgroundColor: '#ffffff',
  },
  defaultAddressText: {
    marginLeft: 6,
    fontSize: 15,
    color: 'rgb(51, 51, 51)',
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
  },
});

export {EditAddress};
