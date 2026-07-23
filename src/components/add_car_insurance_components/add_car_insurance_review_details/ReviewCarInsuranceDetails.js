import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import PropTypes from 'prop-types';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../../helpers/axiosInstance';
import {Button, P} from '../../index';
import {getAddCarInsuranceDateReselector} from '../../../redux/selectors';
import {
  CAR_INSURANCE_REMINDERS,
  getDDMMYYYYFormat,
  getInsuranceDisplayName,
  GLOBAL_FONT_FAMILY,
  INSURANCE_PAY_TYPE,
  parseDate,
  TYPES_OF_INSURANCE,
} from '../../../helpers/utils';
import {globalStyles} from '../../../helpers/globalStyles';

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
    marginTop: 15,
  },
  carDetailsItemView: {
    flexDirection: 'row',
    justifyContent: 'center',
    // padding: 15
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

const ReviewCarInsuranceDetails = ({onNext, goToStep}) => {
  const {
    objectId,
    productType,
    registrationNumber,
    vehicleDetails,
    policyNumber,
    policyExpiryDate,
    insuranceProvider,
    insuranceCoverTypeIndex,
    insurancePrice,
    insurancePayTypeIndex,
    quickName,
    dueDateReminderTypeIndex,
  } = useSelector(state => getAddCarInsuranceDateReselector(state));
  const customerId = useSelector(state => state.userData.customerId);

  const {
    insuranceProviderId = '',
    insuranceProviderName = '',
    imageUrl = '',
  } = insuranceProvider || {};

  const handleEditDetails = () => {
    goToStep(1);
  };

  const submitData = () => {
    const data = {
      'vehicleRegistrationNumber': [registrationNumber],
      'parentId': 'Insurance',
      'productId': 'Motor',
      'customerId': customerId,
      'vehicleDetails': [vehicleDetails],//`${MakeModel}, ${Colour}, ${YearOfManufacture}, ${FuelType}, ${Transmission}, ${DoorPlanLiteral}`,
      productType,
      'expireDate': getDDMMYYYYFormat(policyExpiryDate),
      'premiumFrequency': insurancePayTypeIndex > -1 ?
          INSURANCE_PAY_TYPE[insurancePayTypeIndex] :
          '',
      'premiumAmount': insurancePrice,
      'insuranceProviderId': insuranceProviderId,
      'policyNumber': policyNumber,
      'typeOfCover': insuranceCoverTypeIndex > -1 ?
          TYPES_OF_INSURANCE[insuranceCoverTypeIndex] :
          '',
      'insuranceProviderDetails': '0786543210',
      'qucikName': quickName,
      'remainderMode': 'Yes',
      'remainderFrequency': {
        '_1week': dueDateReminderTypeIndex.includes(0) ? 'Yes' : 'No',
        '_2week': dueDateReminderTypeIndex.includes(1) ? 'Yes' : 'No',
        '_1month': dueDateReminderTypeIndex.includes(2) ? 'Yes' : 'No',
        '_2month': dueDateReminderTypeIndex.includes(3) ? 'Yes' : 'No',
      },
      'motExpiryDate': getDDMMYYYYFormat(vehicleDetails.motExpiryDate),
    };
    if (objectId) {
      axiosInstance.put(
          `/products/motor/insurance/${objectId}/update?id=${customerId}`,
          JSON.stringify(data)).
          then(response => {
            console.log(response);
            if (response.status === 200) {
              // Toast.showWithGravity('Successfully added', Toast.LONG, Toast.BOTTOM);
              onNext();
            } else Toast.showWithGravity('Something went', Toast.LONG,
                Toast.BOTTOM);
          }).
          catch(error => {
            console.log(error);
            if (error.response.status === 500) {
              Toast.showWithGravity('This vehicle is already added', Toast.LONG,
                  Toast.BOTTOM);
            }
          });
    } else {
      axiosInstance.post(
          `https://api.onesurance.co.uk/products/motor/insurance/add?id=${customerId}`,
          JSON.stringify(data)).
          then(response => {
            console.log(response);
            if (response.status === 200) {
              // Toast.showWithGravity('Successfully added', Toast.LONG, Toast.BOTTOM);
              onNext();
            } else Toast.showWithGravity('Something went', Toast.LONG,
                Toast.BOTTOM);
          }).
          catch(error => {
            console.log(error);
            if (error.response.status === 500) {
              Toast.showWithGravity('This vehicle is already added', Toast.LONG,
                  Toast.BOTTOM);
            }
          });
    }
  };

  const dueDateReminderText = () => {
    return dueDateReminderTypeIndex.map(item => CAR_INSURANCE_REMINDERS[item]).
        join(',\n');
  };

  return (
      <View style={globalStyles.mt25}>
        <View style={styles.headerView}>
          <Text style={styles.titleText}>Review Your Details</Text>
          {/* <Pressable onPress={handleEditDetails}>
            <Text style={styles.subTitleText}>Edit details</Text>
          </Pressable> */}
        </View>
        <View style={styles.carDetailsView}>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Your {getInsuranceDisplayName(
                  productType)}</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.carNameTitle}>{vehicleDetails.make} <P
                  fontSize={12}
                  color={'gray'}>({vehicleDetails.colour})</P></Text>
              <Text style={[
                styles.carInfoSubTitle,
                globalStyles.mt1]}>{vehicleDetails.yearOfManufacture} {vehicleDetails.fuelType} 1.6L {vehicleDetails.Transmission} {vehicleDetails.DoorPlanLiteral}</Text>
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
              <Text style={styles.insuranceName}>{policyExpiryDate === null ?
                  '' :
                  parseDate(policyExpiryDate)}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Type of insurance cover</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{insuranceCoverTypeIndex > -1 ?
                  TYPES_OF_INSURANCE[insuranceCoverTypeIndex] :
                  ''}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Insurance payment
                option</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{insurancePayTypeIndex > -1 ?
                  INSURANCE_PAY_TYPE[insurancePayTypeIndex] :
                  ''}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Insurance Premium</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              {
                insurancePrice !== '' &&
                <Text style={styles.insuranceName}>£{insurancePrice}</Text>
              }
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
              <Text style={styles.insuranceName}>
                {dueDateReminderText()}
              </Text>
            </View>
          </View>
        </View>
        <Button
            text={'Confirm Policy Details'}
            buttonStyle={globalStyles.mt25}
            disabled={false}
            onPress={submitData}
        />
        <Button
            text="Edit Policy Details"
            buttonStyle={[globalStyles.mt15, globalStyles.mb50]}
            outline={true}
            onPress={handleEditDetails}
        />
      </View>
  );
};

ReviewCarInsuranceDetails.propTypes = {
  onNext: PropTypes.func,
  goToStep: PropTypes.func,
};

export {ReviewCarInsuranceDetails};
