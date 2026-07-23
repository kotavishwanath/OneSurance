import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import {Button} from '..';
import {globalStyles} from '../../helpers/globalStyles';
import {
  getDDMMYYYYFormat,
  GLOBAL_FONT_FAMILY,
  INSURANCE_DUE_REMINDERS,
  parseDate,
  UTILITY_BROADBAND_SERVICES,
} from '../../helpers/utils';

const styles = StyleSheet.create({
  headerView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleText: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    marginRight: 5,
  },
  subTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 24,
    color: '#019ae8',
  },
  carDetailsView: {
    backgroundColor: 'white',
    borderRadius: 6,
    marginTop: 20,
  },
  carDetailsItemView: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  carDetailsItemLeftView: {
    width: '50%',
    paddingLeft: 12,
    paddingRight: 6,
    paddingVertical: 10,
    // backgroundColor: 'red',
  },
  carDetailsItemRightView: {
    justifyContent: 'center',
    // alignItems: 'center',
    width: '50%',
    paddingRight: 12,
    paddingLeft: 6,
    paddingVertical: 10,
  },
  titleTextStyle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: 'rgb(102, 102, 102)',
    textAlign: 'right',
  },
  carNameTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
  },
  carInfoSubTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
  },
  borderView: {
    height: 1,
    backgroundColor: 'rgb(239, 239, 239)',
  },
  tinyLogo: {
    height: 29,
    width: 92,
  },
  insuranceName: {
    fontSize: 15,
    lineHeight: 20,
    // marginTop: 3,
  },
  viewMargin: {
    // marginBottom: 13,
  },
  bottomButtons: {
    marginTop: 40,
  },
  editButton: {
    marginTop: 13,
    height: 50,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'rgb(1,154,232)',
    borderWidth: 1,
    marginBottom: 70,
  },
  editTextStyle: {
    color: 'rgb(1,154,232)',
  },
});

const BroadbandBillsReviewDetails = ({onNext, goToStep}) => {
  const {customerId} = useSelector(state => state.userData);
  const {
    objectId,
    address,
    postcode,
    services,
    insuranceProvider,
    amount,
    quickName,
    renewalDate,
    remainderFrequency,
  } = useSelector(state => state.addBroadbanBills);

  const {
    insuranceProviderId = '',
    insuranceProviderName = '',
    imageUrl = '',
  } = insuranceProvider || {};

  const handleEditDetails = () => {
    address === '' ? goToStep(2) : goToStep(1);
  };

  const submitData = () => {
    let data = {
      parentId: 'Insurance',
      productId: 'Utilities',
      productType: 'Broadband',
      customerId,
      address,
      utilitiesProviderId: insuranceProviderId,
      utilityType: broadbandServices(),
      typeOfMeter: '',
      typeOfEconomyMeter: '',
      paymentMethod: '',
      howMuchEnergyYouUse: '',
      kwhForElectricity: '',
      kwhForGas: '',
      nickName: quickName,
      remainderMode: 'Yes',
      remainderFrequency: {
        _1week: remainderFrequency.includes(0) ? 'Yes' : 'No',
        _2week: remainderFrequency.includes(1) ? 'Yes' : 'No',
        _1month: remainderFrequency.includes(2) ? 'Yes' : 'No',
        _2month: remainderFrequency.includes(3) ? 'Yes' : 'No',
      },
      renewalDate: getDDMMYYYYFormat(renewalDate),
      monthlyBill: amount,
    };
    if (objectId) {
      data.objectId = objectId;
      axiosInstance.put(
          `/products/utilities/update/${objectId}?id=${customerId}`,
          JSON.stringify(data)).
          then(response => {
            console.log(response);
            if (response.status === 200) {
              // Toast.showWithGravity(objectId ? 'Successfully updated' : 'Successfully added', Toast.LONG, Toast.BOTTOM);
              onNext();
            } else Toast.showWithGravity('Something went', Toast.LONG,
                Toast.BOTTOM);
          }).
          catch(error => {
            console.log(error.response);
            if (error.response.status === 500) {
              Toast.showWithGravity('This Utility is already added', Toast.LONG,
                  Toast.BOTTOM);
            }
          });
    } else {
      axiosInstance.post(`/products/utilities/add?id=${customerId}`,
          JSON.stringify(data)).
          then(response => {
            console.log(response);
            if (response.status === 200) {
              Toast.showWithGravity(
                  objectId ? 'Successfully updated' : 'Successfully added',
                  Toast.LONG, Toast.BOTTOM);
              onNext();
            } else Toast.showWithGravity('Something went', Toast.LONG,
                Toast.BOTTOM);
          }).
          catch(error => {
            console.log(error.response);
            if (error.response.status === 500) {
              Toast.showWithGravity('This Utility is already added', Toast.LONG,
                  Toast.BOTTOM);
            }
          });
    }
  };

  const dueDateReminderText = () => {
    return remainderFrequency.map(item => INSURANCE_DUE_REMINDERS[item]).
        join(',\n');
  };

  const broadbandServices = () => {
    return services.map(item => UTILITY_BROADBAND_SERVICES[item]).
        join(', ');
  };

  return (
      <View style={globalStyles.mt40}>
        <View style={styles.headerView}>
          <Text style={styles.titleText}>Review Your Details</Text>
        </View>
        <View style={styles.carDetailsView}>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Property Address</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={[
                styles.carInfoSubTitle,
                globalStyles.mt1]}>{address}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Broadband Provider</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              {
                insuranceProviderId !== '' && (
                    <>
                      {
                        imageUrl !== '' && (
                            <Image
                                style={styles.tinyLogo}
                                source={{uri: imageUrl}}
                                resizeMode="contain"
                            />
                        )
                      }
                      <Text
                          style={styles.insuranceName}>{insuranceProviderName}</Text>
                    </>
                )
              }
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Services</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{broadbandServices()}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Monthly Bill</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>£{amount}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Next Renewal Date</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{renewalDate === null ?
                  '' :
                  parseDate(renewalDate)}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Quick name</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{quickName}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Remainder Set</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{dueDateReminderText()}</Text>
            </View>
          </View>
        </View>
        <Button
            text={'Confirm Details'}
            buttonStyle={globalStyles.mt30}
            disabled={false}
            onPress={submitData}
        />
        <Button
            text="Edit Details"
            buttonStyle={globalStyles.mt15}
            outline={true}
            onPress={handleEditDetails}
        />
      </View>
  );
};

export {BroadbandBillsReviewDetails};
