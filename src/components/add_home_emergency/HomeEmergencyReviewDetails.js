import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import {Button} from '../../components';
import {globalStyles} from '../../helpers/globalStyles';
import {
  BUILDING_TYPE,
  getDDMMYYYYFormat,
  GLOBAL_FONT_FAMILY,
  HOME_EMERGENCY_POLICY_COVERS,
  HOME_EMERGENCY_POLICY_TYPES,
  INSURANCE_DUE_REMINDERS,
  INSURANCE_PAY_TYPE,
  parseDate,
} from '../../helpers/utils';

const HomeEmergencyReviewDetails = ({onNext, goToStep}) => {
  const {customerId} = useSelector(state => state.userData);
  const {
    objectId,
    address,
    insuranceProvider,
    premiumAmount,
    policyNumber,
    policyCover,
    policyType,
    buildingType,
    premiumFrequency,
    expireDate,
    quickName,
    remainderFrequency,
  } = useSelector(state => state.addHomeEmergency);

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
      productId: 'Property',
      productType: 'HomeEmergencyCover',
      customerId,
      address,
      contents: policyCovers(),
      premiumAmount,
      homeOwnerOrLandlordPolicy: policyType > -1 ?
          HOME_EMERGENCY_POLICY_TYPES[policyType] :
          '',
      typeOfBuilding: buildingType > -1 ? BUILDING_TYPE[buildingType] : '',
      premiumFrequency: premiumFrequency > -1 ?
          INSURANCE_PAY_TYPE[premiumFrequency] :
          '',
      insuranceProviderId,
      policyNumber,
      interestRate: '',
      expireDate: getDDMMYYYYFormat(expireDate),
      qucikName: quickName,
      remainderMode: 'Yes',
      remainderFrequency: {
        _1week: remainderFrequency.includes(0) ? 'Yes' : 'No',
        _2week: remainderFrequency.includes(1) ? 'Yes' : 'No',
        _1month: remainderFrequency.includes(2) ? 'Yes' : 'No',
        _2month: remainderFrequency.includes(3) ? 'Yes' : 'No',
      },
    };

    if (objectId) {
      data.objectId = objectId;

      axiosInstance.put(
          `/products/property/insurance/${objectId}/update?id=${customerId}`,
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
              Toast.showWithGravity('This Home is already added', Toast.LONG,
                  Toast.BOTTOM);
            }
          });
    } else {
      axiosInstance.post(`/products/property/insurance/add?id=${customerId}`,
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
              Toast.showWithGravity('This Home is already added', Toast.LONG,
                  Toast.BOTTOM);
            }
          });
    }
  };

  const dueDateReminderText = () => {
    return remainderFrequency.map(item => INSURANCE_DUE_REMINDERS[item]).
        join(',\n');
  };

  const policyCovers = () => {
    return policyCover.map(item => HOME_EMERGENCY_POLICY_COVERS[item]).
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
              <Text style={styles.titleTextStyle}>Policy number</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{policyNumber}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Policy covers</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{policyCovers()}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Policy expiry date</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{expireDate === null ?
                  '' :
                  parseDate(expireDate)}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={styles.carDetailsItemLeftView}>
              <Text style={styles.titleTextStyle}>Insurance payment
                option</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{premiumFrequency > -1 ?
                  INSURANCE_PAY_TYPE[premiumFrequency] :
                  ''}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Insurance premium</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              {premiumAmount !== '' &&
              <Text style={styles.insuranceName}>£{premiumAmount}</Text>}
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Quick Name</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              {quickName !== '' &&
              <Text style={styles.insuranceName}>{quickName}</Text>}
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

export {HomeEmergencyReviewDetails};
