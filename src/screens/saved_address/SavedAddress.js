import React, {useEffect, useState} from 'react';
import {Image, Pressable, ScrollView, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import Modal from 'react-native-modal';
import Toast from 'react-native-simple-toast';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import axiosInstance from '../../helpers/axiosInstance';
import {styles} from './SavedAddressStyles';
import {globalStyles} from '../../helpers/globalStyles';
import SpinnerImg from '../../../asserts/Images/Loader.gif';

const getCombinedAddressString = address => {
  console.log(address);
  if (address) {
    const {
      city,
      country,
      county,
      houseNumber,
      line3,
      postcode,
      streetName,
    } = address;
    return `${houseNumber} ${streetName}, ${line3}, ${city}, ${county}, ${postcode}, ${country}`;
  } else return '';
};

const SavedAddress = ({navigation}) => {
  const [userName, setUserName] = useState('');
  const [addressData, setAddressData] = useState({
    loading: true,
    addressList: [],
  });
  const [selectedAddressData, setSelectedAddressData] = useState(null);
  const [showModalPopUp, setShowModalPopUp] = useState(false);
  const {customerId} = useSelector(state => state.userData);
  const {loading, addressList} = addressData;

  useEffect(() => {
    // Return the function to unsubscribe from the event so it gets removed on unmount
    return navigation.addListener('focus', () => {
      // The screen is focused
      // Call any action
      getAddressList();
    });
  }, [navigation]);

  const getAddressList = () => {
    axiosInstance.get(
        `https://api.onesurance.co.uk/customer/${customerId}?id=${customerId}`).
        then(response => {
          console.log(response);
          const {status, data} = response;
          if (status === 200 && data && data) {
            const {firstName, lastName, addresses} = data;
            setUserName(firstName + ' ' + lastName);
            setAddressData({
              loading: false,
              addressList: addresses,
            });
          } else {
            setAddressData(prevData => ({
              ...prevData,
              loading: false,
            }));
            Toast.showWithGravity('Something went wrong. Please try again.',
                Toast.LONG, Toast.BOTTOM);
          }
        }).
        catch(error => {
          console.log(error.response);
          setAddressData(prevData => ({
            ...prevData,
            loading: false,
          }));
          Toast.showWithGravity(error.response.data.message,
              Toast.LONG, Toast.BOTTOM);
        });
  };

  const deleteAddress = () => {
    const {addressId} = selectedAddressData;

    const data = {
      addressId,
    };

    axiosInstance.delete(
        `https://api.onesurance.co.uk/customer/${customerId}/address/${addressId}?id=${customerId}`,
        {
          data: JSON.stringify(data),
        }).
        then(response => {
          console.log(response);
          const {status} = response;
          if (status === 200) {
            setSelectedAddressData(null);
            setShowModalPopUp(false);
            getAddressList();
          } else {
            Toast.showWithGravity('Something went wrong. Please try again.',
                Toast.LONG, Toast.BOTTOM);
          }
        }).
        catch(error => {
          console.log(error.response);
          setAddressData(prevData => ({
            ...prevData,
            loading: false,
          }));
          Toast.showWithGravity('Something went wrong. Please try again.',
              Toast.LONG, Toast.BOTTOM);
        });
  };

  const handleDefaultAddress = () => {
    const {
      addressId: tempAddressId,
      postcode: tempPostCode,
      city: tempCity,
      country: tempCountry,
      county: tempCounty,
      defaultAddress: tempDefaultaddress,
      houseNumber: tempHouseNumber,
      line3: tempLine3,
      streetName: tempStreetName,
    } = selectedAddressData;

    const data = {
      'addressId': tempAddressId,
      'houseNumber': tempHouseNumber,
      'streetName': tempStreetName,
      'line3': tempLine3,
      'city': tempCity,
      'county': tempCounty,
      'postcode': tempPostCode,
      'country': 'UK',
      'defaultAddress': true,
    };

    axiosInstance.put(`/customer/${customerId}/address?id=${customerId}`,
        JSON.stringify(data)).
        then(response => {
          console.log(response);
          const {status} = response;
          if (status === 200) {
            setSelectedAddressData(null);
            setShowModalPopUp(false);
            getAddressList();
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

  const showModal = () => {
    setShowModalPopUp(true);
  };

  const closeModal = () => {
    setShowModalPopUp(false);
    setSelectedAddressData(null);
  };

  if (loading) {
    return (
        <View
            style={[
              globalStyles.fl1,
              globalStyles.aic,
              globalStyles.jcc,
            ]}
        >
          {/* <ActivityIndicator size="large" color="red"/> */}
          <Image source={SpinnerImg} style={{width: 100, height: 100}}/>
        </View>
    );
  }

  if (addressList.length === 0) {
    return (
        <View
            style={[
              globalStyles.fl1,
              globalStyles.aic,
              globalStyles.jcc,
            ]}
        >
          <Text style={[globalStyles.h3]}>No addresses were added</Text>
        </View>
    );
  }

  const buildAddressCardsList = addressList.map((item, index) => {
    const {defaultAddress} = item;
    const address = getCombinedAddressString(item);

    const openOptions = () => {
      console.log(item);
      setSelectedAddressData(item);
      showModal();
    };

    //As we are removing the edit address functionality
    const handleEditAddress = () => {
      // console.log(item);
      // // setSelectedAddressData(item);
      // navigation.navigate('EditAddress', {address: item});
    };

    return (
        <View style={styles.addressTile} key={index}>
          {
            defaultAddress === true && (
                <View style={styles.defaultView}>
                  <Text style={styles.defaultText}>Default</Text>
                  <Pressable onPress={openOptions}>
                    <Entypo
                        name="dots-three-horizontal"
                        size={16}
                        style={styles.optionRightIcon}
                    />
                  </Pressable>
                </View>
            )
          }
          <View style={styles.addressView}>
            <View style={styles.nameView}>
              <Text style={styles.nameText}>{userName}</Text>
              {
                defaultAddress === false && (
                    <Pressable onPress={openOptions}>
                      <Entypo
                          name="dots-three-horizontal"
                          size={16}
                      />
                    </Pressable>
                )
              }
            </View>
            <View style={styles.addressLinesView}>
              <Text style={styles.addressText}>{address}</Text>
              {/*<Feather*/}
              {/*    name='edit'*/}
              {/*    size={18}*/}
              {/*    style={styles.editIcon}*/}
              {/*/>*/}
            </View>
          </View>
        </View>
    );
  });

  return (
      <ScrollView style={[styles.container, globalStyles.containerColor]}>
        {buildAddressCardsList}
        <Modal
            style={styles.sdActionsModal}
            isVisible={showModalPopUp}
            useNativeDriver={true}
            swipeDirection={['up', 'down', 'left', 'right']}
            onBackdropPress={closeModal}
            onBackButtonPress={closeModal}
        >
          <View style={styles.sdActionsModalInner}>
            <View style={styles.sdActionsModalDragLine}/>
            {/*<Pressable*/}
            {/*    style={styles.sdActionsModalItem}*/}
            {/*    onPress={redirectToEditAddress}*/}
            {/*>*/}
            {/*  <Feather*/}
            {/*      name="edit"*/}
            {/*      style={styles.sdActionsModalItemIcon}*/}
            {/*  />*/}
            {/*  <Text style={styles.sdActionsModalItemText}>Edit address</Text>*/}
            {/*</Pressable>*/}
            {
              selectedAddressData && selectedAddressData.defaultAddress ?
                  <Text style={[globalStyles.h5, globalStyles.mb5]}>This is your
                    default address, hence you could’t delete
                    it. If you want to delete this address, then please set
                    another address as a default one.</Text> : (
                      <>
                        <Pressable
                            style={styles.sdActionsModalItem}
                            onPress={deleteAddress}
                        >
                          <Feather
                              name="trash"
                              style={styles.sdActionsModalItemIcon}
                          />
                          <Text style={styles.sdActionsModalItemText}>Delete
                            address</Text>
                        </Pressable>
                        {/* <Pressable
                            style={[styles.sdActionsModalItem]}
                            onPress={handleDefaultAddress}
                        >
                          <Feather
                              name="check-circle"
                              style={styles.sdActionsModalItemIcon}
                          />
                          <Text style={styles.sdActionsModalItemText}>Set as a
                            default
                            address</Text>
                        </Pressable> */}
                      </>
                  )
            }
          </View>
        </Modal>
      </ScrollView>
  );
};

export {SavedAddress};
