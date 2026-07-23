import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import PropTypes from 'prop-types';
import {useSelector} from 'react-redux';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import {Button} from '../index';
import {
  getDDMMYYYYFormat,
  getInsurancePremiumText,
  GLOBAL_FONT_FAMILY,
  HEALTH_INSURANCE_COVER_TYPE,
  HEALTH_INSURANCE_RENEWAL_TYPE,
  INSURANCE_DUE_REMINDERS,
  parseDate,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const HealthInsuranceReviewDetails = ({onNext, goToStep}) => {
  const {customerId, firstName, lastName} = useSelector(
      state => state.userData);

  const {
    objectId,
    isCustomPolicyOwnerNameIndex,
    policyOwnerName,
    policyNumber,
    gpAddress,
    insuranceProvider,
    insuranceCoverTypeIndex,
    insuranceRenewalTypeIndex,
    insurancePrice,
    quickName,
    policyExpireDate,
    healthInsuranceReminderIndex,
  } = useSelector(state => state.addHealthInsurance);

  const {
    insuranceProviderId = '',
    insuranceProviderName = '',
    imageUrl = '',
  } = insuranceProvider || {};

  const handleEditDetails = () => {
    goToStep(1);
  };

  const getUserName = () => {
    if (firstName === '' && lastName === '') {
      return 'Onesurance';
    } else return `${firstName} ${lastName}`;
  };

  const submitData = () => {
    const data = {
      parentId: 'Insurance',
      productId: 'Health',
      customerId,
      productType: 'Health',
      personName: isCustomPolicyOwnerNameIndex === 0 ?
          getUserName() :
          policyOwnerName,
      insuranceProviderId,
      coverAmount: '',
      type: insuranceCoverTypeIndex > -1 ?
          HEALTH_INSURANCE_COVER_TYPE[insuranceCoverTypeIndex] :
          '',
      expireDate: getDDMMYYYYFormat(policyExpireDate),
      premiumFrequency: HEALTH_INSURANCE_RENEWAL_TYPE[insuranceRenewalTypeIndex],
      premiumAmount: insurancePrice,
      nickName: quickName,
      policyNumber,
      gp: gpAddress,
      remainderMode: 'Yes',
      remainderFrequency: {
        _1week: healthInsuranceReminderIndex.includes(0) ? 'Yes' : 'No',
        _2week: healthInsuranceReminderIndex.includes(1) ? 'Yes' : 'No',
        _1month: healthInsuranceReminderIndex.includes(2) ? 'Yes' : 'No',
        _2month: healthInsuranceReminderIndex.includes(3) ? 'Yes' : 'No',
      },
    };

    if (objectId) {
      data.objectId = objectId;
      console.log('Health Insurance');
      console.log(data);
      axiosInstance.put(
          `/products/health/insurance/${objectId}/update?id=${customerId}`,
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
              Toast.showWithGravity('This Health is already added', Toast.LONG,
                  Toast.BOTTOM);
            }
          });
    } else {
      axiosInstance.post(
          `https://api.onesurance.co.uk/products/health/insurance/add?id=${customerId}`,
          JSON.stringify(data)).
          then(response => {
            if (response.status === 200) {
              onNext();
            } else Toast.showWithGravity('Something went', Toast.LONG,
                Toast.BOTTOM);
          }).
          catch(() => {
            Toast.showWithGravity('This policy is already added', Toast.LONG,
                Toast.BOTTOM);
          });
    }
  };

  const dueDateReminderText = healthInsuranceReminderIndex.map(
      item => INSURANCE_DUE_REMINDERS[item]).join(',\n');

  return (
      <View style={globalStyles.mt40}>
        <View style={styles.headerView}>
          <Text style={styles.titleText}>Review Your Details</Text>
          {/* <Pressable onPress={handleEditDetails}>
            <Text style={styles.subTitleText}>Edit details</Text>
          </Pressable> */}
        </View>
        <View style={styles.carDetailsView}>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Insurance for:</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text
                  style={styles.carNameTitle}>{isCustomPolicyOwnerNameIndex ===
              0 ? getUserName() : policyOwnerName}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Insurance Provider</Text>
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
              <Text style={styles.titleTextStyle}>Policy Number</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{policyNumber}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Policy expiry date</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{policyExpireDate === null ?
                  '' :
                  parseDate(policyExpireDate)}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Type of insurance cover</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text
                  style={styles.insuranceName}>{HEALTH_INSURANCE_COVER_TYPE[insuranceCoverTypeIndex]}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Insurance payment
                option</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text
                  style={styles.insuranceName}>{HEALTH_INSURANCE_RENEWAL_TYPE[insuranceRenewalTypeIndex]}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Insurance Premium</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              {insurancePrice !== '' &&
              <Text style={styles.insuranceName}>{getInsurancePremiumText(
                  insurancePrice, insuranceRenewalTypeIndex)}</Text>}
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Quick Name</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{quickName}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Reminder set</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{dueDateReminderText}</Text>
            </View>
          </View>
        </View>
        <Button
            text={'Confirm Policy Details'}
            buttonStyle={globalStyles.mt20}
            disabled={false}
            onPress={submitData}
        />
        <Button
            text="Edit Policy Details"
            buttonStyle={globalStyles.mt20}
            disabled={false}
            outline={true}
            onPress={handleEditDetails}
        />
      </View>
  );
};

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
    width: '50%',
    paddingRight: 12,
    paddingLeft: 6,
    paddingVertical: 10,
  },
  titleTextStyle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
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
    height: 25,
    width: 75,
  },
  insuranceName: {
    fontSize: 15,
    lineHeight: 20,
    marginTop: 3,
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

HealthInsuranceReviewDetails.propTypes = {
  onNext: PropTypes.func,
};

export {HealthInsuranceReviewDetails};
