import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import HomeAddressSearchFiled
  from '../../components/home_address_search_field/HomeAddressSearchFiled';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {Button} from '../../components';
import {globalStyles} from '../../helpers/globalStyles';

const AddNewAddress = ({navigation}) => {
  const [address, setAddress] = useState('');
  const {customerId} = useSelector(state => state.userData);
  const postcode = useSelector(state => state.addHomeInsurance.postcode);

  const splitAddress = () => {
    let splitAddressAry = address.split(',');
    console.log('Door number and Street: ' + splitAddressAry[0]);
    console.log('council: ' + splitAddressAry[5]);
    let doorAndStreet = splitAddressAry[0];
    let council = splitAddressAry[5];
    if (doorAndStreet.match(/^\d/)) {
      // Return true
      const [doorNumber, ...streetName] = doorAndStreet.split(' ');
      console.log('Door number is: ' + doorNumber + '--> Street Number: ' +
          streetName.join(' '));
      return {
        doorNumber, streetName: streetName.join(' '), council,
      };
    } else {
      let houseName = doorAndStreet;
      console.log('House name which is also known as villa: ' + houseName);
      return {
        doorNumber: '', streetName: houseName, council,
      };
    }
  };

  const handleSaveAddress = () => {
    const {doorNumber, streetName, council} = splitAddress();
    const data = {
      'houseNumber': doorNumber,
      'streetName': streetName,
      'line3': '',
      'city': council,
      'county': '',
      'postcode': postcode,
      'country': 'UK',
      'defaultAddress': false,
    };

    axiosInstance.post(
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

  const handleAddress = data => setAddress(data);

  const clearSelectedAddress = () => setAddress('');

  return (
      <View style={[styles.container, globalStyles.containerColor]}>
        <Text style={styles.titleText}>Search by postcode</Text>
        <View style={styles.postCodeText}>
          <HomeAddressSearchFiled
              onGPChange={handleAddress}
              value={address}
              placeholder={'Enter Postcode'}
              onSaveAction={handleSaveAddress}
              onCleanSearch={clearSelectedAddress}
              hideSavedAddressPicker={true}
              autoCapitalize="characters"
          />

          {/* <HomeAddressSearchFiled
            placeholder={'Enter your postcode'}
            value={homePostCode}
            onGPChange={handlePostCode}
            onCleanSearch={handleAddressRemove}
            autoCapitalize="characters"
        /> */}
          {
            address !== '' && (
                <Button
                    buttonStyle={globalStyles.mt15}
                    text={'Save Address'}
                    onPress={handleSaveAddress}
                />
            )
          }
        </View>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // justifyContent: 'center',
    alignItems: 'center',
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.SemiBold,
    color: 'rgb(34, 34, 34)',
    marginTop: 35,
    fontSize: 22,
  },
  postCodeText: {
    marginTop: 30,
    width: '90%',
  },
  findAddressButton: {
    width: '95%',
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 23,
    marginTop: 20,
  },
  findText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 16,
    color: '#ffffff',
  },
});

export {AddNewAddress};
