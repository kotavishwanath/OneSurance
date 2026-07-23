import React, {useState} from 'react';
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  Text,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/Feather';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import {Radio} from '../radio/Radio';
import {globalStyles} from '../../helpers/globalStyles';
import {styles} from '../home_address_search_field/HomeAddressSearchFiledStyles';
import SpinnerImg from '../../../asserts/Images/Loader.gif';

const ExistingAddressPicker = ({onChange}) => {
  const [loading, setLoading] = useState(false);
  const [modalVisibility, setModalVisibility] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const {customerId} = useSelector(state => state.userData);

  const getSavedAddresses = () => {
    setLoading(true);

    axiosInstance.get(
        `https://api.onesurance.co.uk/customer/${customerId}?id=${customerId}`).
        then(response => {
          console.log(response);
          const {status, data} = response;
          if (status === 200 && data) {
            setLoading(false);
            setAddresses(data.addresses || []);
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
          setLoading(false);
        }).
        catch(error => {
          console.log(error.response);
          setLoading(false);
          Toast.showWithGravity(error.response.data.message,
              Toast.LONG, Toast.BOTTOM);
        });
  };

  const openModal = () => {
    setModalVisibility(true);
    getSavedAddresses();
  };

  const closeModal = () => {
    setModalVisibility(false);
  };

  const renderItem = ({item, index}) => {
    const {
      city = '',
      country = '',
      county = '',
      houseNumber = '',
      line3 = '',
      postcode = '',
      streetName = '',
    } = item;
    const itemString = `${houseNumber}, ${streetName}, ${line3}, ${county}, ${city}, ${country}, ${postcode}`;

    const handleGPSelect = () => {
      closeModal();
      onChange(itemString);
    };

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
            <Text style={styles.gpModalItemRightText}>{itemString}</Text>
          </View>
          <Radio active={false}/>
        </Pressable>
    );
  };

  const keyExtractor = item => item.addressId;

  return (
      <>
        <Pressable onPress={openModal}>
          <Text style={styles.gpAnchorText}>Pick from existing addresses</Text>
        </Pressable>
        <Modal
            isVisible={modalVisibility}
            useNativeDriver={true}
            onBackButtonPress={closeModal}
            onBackdropPress={closeModal}
        >
          <SafeAreaView style={globalStyles.fl1}>
            <View style={styles.gpModal}>
              <View style={styles.gpModalHeader}>
                <Text style={styles.gpModalHeaderText}>Select from existing
                  addresses</Text>
                <Pressable onPress={closeModal}>
                  <Icon
                      name="x"
                      size={22}
                      color="#ffffff"
                  />
                </Pressable>
              </View>
              {
                loading ? (
                    <View
                        style={[
                          globalStyles.fl1,
                          globalStyles.aic,
                          globalStyles.jcc,
                        ]}
                    >
                      {/* <ActivityIndicator size="large" color="red"/> */}
                      <Image source={SpinnerImg}
                             style={{width: 100, height: 100}}/>
                    </View>
                ) : (
                    addresses.length === 0 ? (
                        <Text
                            style={[
                              globalStyles.h3,
                              globalStyles.textCenter,
                              globalStyles.mt40,
                            ]}
                        >Don't have any saved addresses</Text>
                    ) : (
                        <FlatList
                            data={addresses}
                            renderItem={renderItem}
                            keyExtractor={keyExtractor}
                        />
                    )
                )
              }
            </View>
          </SafeAreaView>
        </Modal>
      </>
  );
};

export default ExistingAddressPicker;
