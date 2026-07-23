import React, {memo, useEffect, useReducer, useRef} from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  View,
} from 'react-native';
import Toast from 'react-native-simple-toast';
import Modal from 'react-native-modal';
import AlphabetList from 'react-native-section-alphabet-list';
import Icon from 'react-native-vector-icons/Feather';
import PropTypes from 'prop-types';
import {Radio} from '../radio/Radio';
import {globalStyles} from '../../helpers/globalStyles';
import styles from './InsuranceProviderSelectStyles';
import axiosInstance from '../../helpers/axiosInstance';
import {useSelector} from 'react-redux';

const initialState = {
  isModalVisible: false,
  isSearchFieldVisible: false,
  searchString: '',
  insuranceProviderList: [],
  searchedData: [],
  isSearched: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'update_modal_visibility':
      return {
        ...state,
        isModalVisible: action.payload,
      };
    case 'update_search_field_visibility':
      return {
        ...state,
        isSearchFieldVisible: action.payload,
      };
    case 'update_search_string':
      return {
        ...state,
        searchString: action.payload,
      };
    case 'update_search_data':
      return {
        ...state,
        searchedData: action.payload.searchedData,
        isSearched: action.payload.isSearched,
      };
    case 'update_insurance_provider_list':
      return {
        ...state,
        insuranceProviderList: action.payload,
        isModalVisible: true,
      };
    case 'hide_search_field':
      return {
        ...state,
        searchString: '',
        searchedData: [],
        isSearched: false,
        isSearchFieldVisible: false,
      };
    default:
      return state;
  }
};

const InsuranceProviderSelect = memo(
    ({category, subCategory, data, onChange}) => {
      const [state, dispatch] = useReducer(reducer, initialState);
      const didMount = useRef(false);

      const {customerId} = useSelector(state => state.userData);

      const {
        isModalVisible,
        isSearchFieldVisible,
        searchString,
        isSearched,
        insuranceProviderList,
        searchedData,
      } = state;

      useEffect(() => {
        if (didMount.current) {
          handleSearch();
        } else didMount.current = true;
      }, [searchString]);

      const openModal = () => {
        getInsuranceProviderList();
      };

      const closeModal = () => {
        dispatch({
          type: 'update_modal_visibility',
          payload: false,
        });
      };

      const getInsuranceProviderList = () => {
        axiosInstance.get(
            `https://api.onesurance.co.uk/products/common/get/insuranceProvider/${category}/${subCategory}?id=${customerId}`).
            then(response => {
              console.log(response);
              const {status, data} = response;
              if (status === 200) {
                const ipList = data.map(({id, providerName, imageUrl}) => ({
                  key: id,
                  value: providerName,
                  imageUrl,
                }));
                dispatch({
                  type: 'update_insurance_provider_list',
                  payload: ipList,
                });
              } else Toast.showWithGravity('Something went wrong', Toast.LONG,
                  Toast.BOTTOM);
            }).
            catch(errors => {
              console.log(errors.response);
              Toast.showWithGravity('Something went wrong', Toast.LONG,
                  Toast.BOTTOM);
            });
      };

      const getSelectedInsuranceProviderData = (id) => {
        axiosInstance.get(
            `https://api.onesurance.co.uk/products/common/get/insuranceProvider/${id}?id=${customerId}`).
            then(response => {
              console.log(response);
              const {status, data} = response;
              if (status === 200) {
                dispatch({
                  type: 'update_modal_visibility',
                  payload: false,
                });
                onChange(data);
              } else Toast.showWithGravity('Something went wrong', Toast.LONG,
                  Toast.BOTTOM);
            }).
            catch(error => {
              console.log(error.response);
              Toast.showWithGravity('Something went wrong', Toast.LONG,
                  Toast.BOTTOM);
            });
      };

      const showSearchField = () => {
        dispatch({
          type: 'update_search_field_visibility',
          payload: true,
        });
      };

      const hideSearchField = () => {
        dispatch({
          type: 'hide_search_field',
        });
      };

      const handleSearchStringChange = text => {
        dispatch({
          type: 'update_search_string',
          payload: text,
        });
      };

      const handleSearch = () => {
        const searchedData = insuranceProviderList.filter(
            ({value}) => value.includes(searchString));

        dispatch({
          type: 'update_search_data',
          payload: {
            searchedData,
            isSearched: true,
          },
        });
      };

      const renderSectionHeader = ({title}) => {
        return (
            <View style={styles.ipsModalContentSection}>
              <Text style={styles.ipsModalContentSectionText}>{title}</Text>
            </View>
        );
      };

      const renderSectionItem = (item) => {
        const handleSectionSelect = () => {
          getSelectedInsuranceProviderData(item.key);
        };

        const isRadioActive = data && data.insuranceProviderId === item.key ?
            true :
            false;

        return (
            <Pressable
                style={styles.ipsModalContentSectionItem}
                onPress={handleSectionSelect}
            >
              <View style={styles.ipsModalContentSectionItemSection}>
                {
                  item.imageUrl !== '' && (
                      <Image
                          source={{uri: item.imageUrl}}
                          style={styles.ipsModalContentSectionItemIcon}
                          resizeMode="contain"
                      />
                  )
                }
              </View>
              <Text
                  style={styles.ipsModalContentSectionItemText}>{item.value}</Text>
              <Radio active={isRadioActive}/>
            </Pressable>
        );
      };

      // const title = subCategory === 'GasAndElectricity' ? 'Utility Provider' : 'Insurance provider';

      const titleName = name => {
        if (name == 'GasAndElectricity') {
          return 'Utility Provider';
        } else if (name == 'Broadband') {
          return 'Select provider';
        } else {
          return 'Insurance provider';
        }
      };

      return (
          <>
            {
              data === undefined || data === null ? (
                  <Pressable style={styles.ips} onPress={openModal}>
                    <Text style={styles.ipsLabel}>{titleName(
                        subCategory)}</Text>
                    <Icon name="menu" size={22} color="#666666"/>
                  </Pressable>
              ) : (
                  <Pressable style={styles.ipsSelected} onPress={openModal}>
                    <Text style={styles.ipsSelectedLabel}>{titleName(
                        subCategory)}</Text>
                    <View style={styles.ipsSelectedContentView}>
                      {
                        data.imageUrl !== '' && (
                            <Image
                                source={{uri: data.imageUrl}}
                                style={styles.ipsSelectedContentImage}
                                resizeMode="contain"
                            />
                        )
                      }
                      <Text
                          style={styles.ipsSelectedContentText}>{data.insuranceProviderName}</Text>
                      <Icon name="menu" size={22} color="#666666"/>
                    </View>
                  </Pressable>
              )
            }
            <Modal
                isVisible={isModalVisible}
                useNativeDriver={true}
                onBackButtonPress={closeModal}
                onBackdropPress={closeModal}
            >
              <SafeAreaView style={globalStyles.fl1}>
                <View style={styles.ipsModal}>
                  <View
                      style={[
                        styles.ipsModalHeader,
                        isSearchFieldVisible && styles.ipsModalHeaderHidden,
                      ]}
                  >
                    <Text style={styles.ipsModalHeaderText}>Select Insurance
                      Provider</Text>
                    <Pressable
                        style={globalStyles.mr9}
                        onPress={showSearchField}
                    >
                      <Icon name="search" size={20} color="#ffffff"/>
                    </Pressable>
                  </View>
                  <View
                      style={[
                        styles.ipsModalHeader,
                        !isSearchFieldVisible && styles.ipsModalHeaderHidden,
                      ]}
                  >
                    <Pressable
                        style={styles.ipsModalHeaderBackButton}
                        onPress={hideSearchField}
                    >
                      <Icon name="arrow-left" size={20} color="#ffffff"/>
                    </Pressable>
                    <View style={styles.ipsModalHeaderSearchWrapper}>
                      <TextInput
                          style={styles.ipsModalHeaderSearchInput}
                          value={searchString}
                          onChangeText={handleSearchStringChange}
                      />
                      <Pressable
                          style={styles.ipsModalHeaderSearchInputIcon}
                          onPress={handleSearch}
                      >
                        <Icon
                            name="search"
                            size={18}
                            color="#ffffff"
                        />
                      </Pressable>
                    </View>
                  </View>
                  {
                    isSearched ? (
                        searchedData.length > 0 ?
                            (
                                <AlphabetList
                                    style={globalStyles.fl1}
                                    data={searchedData}
                                    renderSectionHeader={renderSectionHeader}
                                    renderItem={renderSectionItem}
                                    indexLetterColor={'#019ae8'}
                                />
                            ) :
                            (<Text style={[
                              globalStyles.textCenter,
                              globalStyles.mt20]}>No search data found</Text>)
                    ) : (
                        insuranceProviderList.length > 0 ?
                            (
                                <AlphabetList
                                    style={globalStyles.fl1}
                                    data={insuranceProviderList}
                                    renderSectionHeader={renderSectionHeader}
                                    renderItem={renderSectionItem}
                                    indexLetterColor={'#019ae8'}
                                />
                            ) :
                            (<Text style={[
                              globalStyles.textCenter,
                              globalStyles.mt20]}>No data found</Text>)
                    )
                  }
                </View>
              </SafeAreaView>
            </Modal>
          </>
      );
    });

InsuranceProviderSelect.propTypes = {
  category: PropTypes.string,
  subCategory: PropTypes.string,
  data: PropTypes.object,
  onChange: PropTypes.func,
};

export {InsuranceProviderSelect};
