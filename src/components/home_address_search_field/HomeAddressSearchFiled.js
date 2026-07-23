import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Keyboard,
  Pressable,
  SafeAreaView,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import Modal from 'react-native-modal';
import Toast from 'react-native-simple-toast';
import Icon from 'react-native-vector-icons/Feather';
import {BlurEffect, Button, FloatingLabelTextInput} from '..';
import {Radio} from '../radio/Radio';
import ExistingAddressPicker
  from '../existing_address_picker/ExistingAddressPicker';
import axiosInstance from '../../helpers/axiosInstance';
import {UPDATE_HOME_INSURANCE_POSTCODE} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';
import {styles} from './HomeAddressSearchFiledStyles';

const HomeAddressSearchFiled = props => {
  const [gpPostcode, setGpPostcode] = useState('');
  const [isGPModalVisible, setGPModalVisibility] = useState(false);
  const [addressList, setAddressList] = useState([]);
  const [selectedGP, setSelectedGP] = useState('');
  const [addresses, setAddresses] = useState([]);

  const {customerId} = useSelector(state => state.userData);
  const dispatch = useDispatch();

  const {
    value,
    placeholder,
    onGPChange,
    onCleanSearch,
    onSaveAction,
    hideSavedAddressPicker,
  } = props;

  useEffect(() => {
    setSelectedGP(value);
    getSavedAddresses();
  }, [selectedGP]);

  const handleGpPostcodeChange = (attrName, value) => {
    setGpPostcode(value.replace(/ +/g, ''));
  };

  const fetchHomeAddress = () => {
    Keyboard.dismiss();
    axiosInstance.get(
        `https://api.onesurance.co.uk/products/property/insurance/address/${gpPostcode}?id=${customerId}`).
        then(response => {
          const {status, data} = response;
          if (status === 200) {
            dispatch({
              type: UPDATE_HOME_INSURANCE_POSTCODE,
              payload: gpPostcode,
            });
            const tempAddressesList = data['Address Details'].addresses;
            var i;
            const sortedAddressList = [];
            for (i = 0; i < tempAddressesList.length; i++) {
              var splitaddress = tempAddressesList[i].split(',');
              var j;
              var sortedAddress = '';
              for (j = 0; j < splitaddress.length; j++) {
                if (splitaddress[j] !== ' ') {
                  if (splitaddress[j] ===
                      splitaddress[splitaddress.length - 1]) {
                    sortedAddress += splitaddress[j];
                  } else {
                    sortedAddress += splitaddress[j] + ',';
                  }
                }
              }
              sortedAddressList.push(sortedAddress);
            }
            // setAddressList([...tempAddressesList, '']);
            setAddressList([...sortedAddressList, '']);
            setGPModalVisibility(true);
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          console.log(error.response);
          Toast.showWithGravity(error.response.data.message,
              Toast.LONG, Toast.BOTTOM);
        });
  };

  const closeGPModal = () => {
    setGPModalVisibility(false);
  };

  const handleSearchAgain = () => {
    setSelectedGP(null);
    onCleanSearch();
  };

  const renderItem = ({item, index}) => {

    const addressWithPostcode = `${item}, ${gpPostcode}`;
    const handleGPSelect = () => {
      setSelectedGP(addressWithPostcode);
      onGPChange(addressWithPostcode);
      setGPModalVisibility(false);
    };

    if (item === '') {
      return (
          <View style={{width: '100%', height: 150}}/>
      );
    }
    return (
        <Pressable
            key={index}
            style={[styles.gpModalItem, styles.gpModalItemBorderBottom]}
            onPress={handleGPSelect}
        >
          <View style={styles.gpModalItemLeft}>
            <Icon name="home" size={40} color="#666666"/>
          </View>
          <View style={styles.gpModalItemRight}>
            <Text
                style={styles.gpModalItemRightText}>{addressWithPostcode}</Text>
          </View>
          <Radio active={false}/>
        </Pressable>
    );
  };

  const keyExtractor = item => item;

  const handleExistingAddressSelect = address => {
    setSelectedGP(address);
    onGPChange(address);
  };

  const getSavedAddresses = () => {
    axiosInstance.get(
        `https://api.onesurance.co.uk/customer/${customerId}?id=${customerId}`).
        then(response => {
          console.log(response);
          const {status, data} = response;
          if (status === 200 && data) {
            setAddresses(data.addresses || []);
          } else {
            Toast.showWithGravity('Something went wrong. Please try again.',
                Toast.LONG, Toast.BOTTOM);
          }
        }).
        catch(error => {
          console.log(error.response);
          Toast.showWithGravity(error.response.data.message,
              Toast.LONG, Toast.BOTTOM);
        });
  };

  return (
      <>
        <View stylw={styles.gpWrapper}>
          {
            selectedGP === '' ? (
                <View style={styles.gpInputWrapper}>
                  <FloatingLabelTextInput
                      attrName="gpPostcode"
                      title={placeholder === '' ?
                          'Postcode of your GP' :
                          placeholder}
                      keyboardType={'default'}
                      value={gpPostcode}
                      otherTextInputProps={{
                        autoCapitalize: 'characters',
                        maxLength: 8,
                      }}
                      updateMasterState={handleGpPostcodeChange}
                  />
                  <Pressable
                      style={styles.gpInputIcon}
                      onPress={fetchHomeAddress}
                  ><Icon name="search" size={22} color="#333333"/></Pressable>
                </View>
            ) : (
                <View style={styles.gpSelectedWrapper}>
                  <View style={styles.gpModalItem}>
                    {/* <View style={styles.gpModalItemLeft}>
                      <Icon name="map-pin" size={40} color="#666666"/>
                    </View> */}
                    <View style={styles.gpModalItemRight}>
                      <Text
                          style={styles.gpModalItemRightText}>{selectedGP}</Text>
                    </View>
                  </View>
                </View>
            )
          }
          {
            selectedGP !== '' && (
                <Pressable onPress={handleSearchAgain}>
                  <Text style={styles.gpAnchorText}>Search for the property
                    address again</Text>
                </Pressable>
            )
          }
          {(hideSavedAddressPicker !== true && selectedGP === '' &&
              addresses.length >= 1) &&
          <ExistingAddressPicker onChange={handleExistingAddressSelect}/>}
          <Modal
              isVisible={isGPModalVisible}
              useNativeDriver={true}
              onBackButtonPress={closeGPModal}
              onBackdropPress={closeGPModal}
          >
            <SafeAreaView style={globalStyles.fl1}>
              <View style={styles.gpModal}>
                <View style={styles.gpModalHeader}>
                  <Text style={styles.gpModalHeaderText}>Select your Home
                    address</Text>
                  <Pressable onPress={closeGPModal}>
                    <Icon
                        name="x"
                        size={22}
                        color="#ffffff"
                    />
                  </Pressable>
                </View>
                <Text style={styles.gpModalSubHeaderText}>Home's
                  near {gpPostcode}</Text>
                {
                  addressList.length === 0 ? (
                      <Text
                          style={[
                            globalStyles.h3,
                            globalStyles.textCenter,
                            globalStyles.mt40,
                          ]}
                      >No addresses found</Text>
                  ) : (
                      <FlatList
                          data={addressList}
                          renderItem={renderItem}
                          keyExtractor={keyExtractor}
                      />
                  )
                }
                <BlurEffect/>
              </View>
            </SafeAreaView>
          </Modal>
        </View>
        {
          selectedGP === '' && (
              <Button
                  text={'Find address'}
                  disabled={gpPostcode === ''}
                  buttonStyle={globalStyles.mt20}
                  onPress={fetchHomeAddress}
              />
          )
        }
      </>
  );
};

export default HomeAddressSearchFiled;
