import React, {useState} from 'react';
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/Feather';
import Toast from 'react-native-simple-toast';
import {BlurEffect, Button, FloatingLabelTextInput} from '..';
import {Radio} from '../radio/Radio';
import {UPDATE_HOME_INSURANCE_POSTCODE} from '../../redux/actions/types';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import axiosInstance from '../../helpers/axiosInstance';
import ri_motorbike_line
  from '../../../asserts/Images/Insurances/HealthInsurances/GP.png';

const styles = StyleSheet.create({
  gpWrapper: {
    width: '100%',
  },
  gpInputWrapper: {
    position: 'relative',
  },
  gpSelectedWrapper: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    overflow: 'hidden',
  },
  gpInputIcon: {
    position: 'absolute',
    top: 16,
    right: 15,
    zIndex: 5,
  },
  gpAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 15,
    lineHeight: 24,
    color: 'rgb(9, 51, 82)',//Platform.OS === 'ios' ? '#019ae8' : '#8660a5',
    marginTop: 20,
    marginBottom: 15,
  },
  gpModal: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  gpModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: getPlatformBasedColor(),
    padding: 16,
  },
  gpModalHeaderText: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 18,
    lineHeight: 24,
    color: '#ffffff',
  },
  gpModalSubHeaderText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    backgroundColor: '#dadada',
    color: '#333333',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  gpModalItem: {
    flexDirection: 'row',
    padding: 10,
  },
  gpModalItemBorderBottom: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#cccccc',
  },
  gpModalItemLeft: {
    width: 30,
    marginRight: 10,
  },
  gpModalItemRight: {
    flex: 1,
    marginRight: -10,
  },
  gpModalItemRightHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
  },
  gpModalItemRightText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    color: '#666666',
  },
  gpModalItemRightAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 14,
    lineHeight: 18,
    color: '#333333',
    marginTop: 10,
  },
});

const GPProviderWithSearch = ({selectedGP, onChange}) => {
  const [gpPostcode, setGpPostcode] = useState('');
  const [addressList, setAddressList] = useState([]);
  const [isGPModalVisible, setGPModalVisibility] = useState(false);

  const {customerId} = useSelector(state => state.userData);
  const dispatch = useDispatch();

  const handleGpPostcodeChange = (attrName, value) => {
    setGpPostcode(value.replace(/ +/g, ''));
  };

  const closeGPModal = () => {
    setGPModalVisibility(false);
  };

  const handleSearchAgain = () => {
    onChange('');
  };

  const fetchHomeAddress = () => {
    axiosInstance.get(
        `https://api.onesurance.co.uk/products/property/insurance/address/${gpPostcode}?id=${customerId}`).
        then(response => {
          console.log(response);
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

  const renderItem = ({item, index}) => {
    const addressWithPostcode = `${item}, ${gpPostcode}`;
    const handleGPSelect = () => {
      onChange(addressWithPostcode);
      setGPModalVisibility(false);
    };

    return (
        <Pressable
            key={index}
            style={[styles.gpModalItem, styles.gpModalItemBorderBottom]}
            onPress={handleGPSelect}
        >
          <View style={styles.gpModalItemLeft}>
            {/* <MaterialIcon name="hospital-building" size={30} color="#666666"/> */}
            <Image source={ri_motorbike_line} style={{width: 30, height: 30}}
                   resizeMode="contain"/>
          </View>
          <View style={styles.gpModalItemRight}>
            <Text
                style={styles.gpModalItemRightHeading}>{addressWithPostcode}</Text>
            {/* <Text style={styles.gpModalItemRightText}>Rings mead
              (Crowthrone)</Text>
            <Text style={styles.gpModalItemRightText}>54 Heath Hill Road
              South</Text>
            <Text style={styles.gpModalItemRightText}>Crowthrone,
              Berkshire</Text>
            <Text style={styles.gpModalItemRightText}>RG5 7BN</Text> */}
            {/*<Text style={styles.gpModalItemRightAnchorText}>T: <P*/}
            {/*    color="#019ae8">01344208060</P></Text>*/}
          </View>
          <Radio active={false}/>
        </Pressable>
    );
  };

  const keyExtractor = item => item;

  return (
      <View stylw={styles.gpWrapper}>
        {
          selectedGP === '' ? (
              <View style={styles.gpInputWrapper}>
                <FloatingLabelTextInput
                    attrName="gpPostcode"
                    title="Postcode of your GP"
                    keyboardType={'default'}
                    value={gpPostcode}
                    otherTextInputProps={{
                      autoCapitalize: 'characters',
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
                  <View style={styles.gpModalItemLeft}>
                    {/* <MaterialIcon
                        name="hospital-building"
                        size={30}
                        color="#666666"
                    /> */}
                    <Image source={ri_motorbike_line}
                           style={{width: 30, height: 30}}
                           resizeMode="contain"/>
                  </View>
                  <View style={styles.gpModalItemRight}>
                    <Text
                        style={styles.gpModalItemRightHeading}>{selectedGP}</Text>
                    {/*<Text style={styles.gpModalItemRightText}>Rings mead*/}
                    {/*  (Crowthrone)</Text>*/}
                    {/*<Text style={styles.gpModalItemRightText}>54 Heath Hill Road*/}
                    {/*  South</Text>*/}
                    {/*<Text style={styles.gpModalItemRightText}>Crowthrone,*/}
                    {/*  Berkshire</Text>*/}
                    {/*<Text style={styles.gpModalItemRightText}>RG5 7BN</Text>*/}
                    {/*<Text style={styles.gpModalItemRightAnchorText}>T: <P*/}
                    {/*    color="#019ae8">01344208060</P></Text>*/}
                  </View>
                </View>
              </View>
          )
        }
        {
          selectedGP !== '' && (
              <Pressable onPress={handleSearchAgain}>
                <Text style={styles.gpAnchorText}>Search again</Text>
              </Pressable>
          )
        }
        {
          selectedGP === '' && (
              <Button
                  text={'Find Address'}
                  disabled={gpPostcode === ''}
                  buttonStyle={globalStyles.mt30}
                  onPress={fetchHomeAddress}
              />
          )
        }
        <Modal
            isVisible={isGPModalVisible}
            useNativeDriver={true}
            onBackButtonPress={closeGPModal}
            onBackdropPress={closeGPModal}
        >
          <SafeAreaView style={globalStyles.fl1}>
            <View style={styles.gpModal}>
              <View style={styles.gpModalHeader}>
                <Text style={styles.gpModalHeaderText}>Select your GP
                  address</Text>
                <Pressable onPress={closeGPModal}>
                  <Icon
                      name="x"
                      size={22}
                      color="#ffffff"
                  />
                </Pressable>
              </View>
              <Text style={styles.gpModalSubHeaderText}>GPs
                near {gpPostcode}</Text>
              <FlatList
                  data={addressList}
                  renderItem={renderItem}
                  keyExtractor={keyExtractor}
              />
              <BlurEffect/>
            </View>
          </SafeAreaView>
        </Modal>
      </View>
  );
};

export {GPProviderWithSearch};
