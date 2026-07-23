import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import {Button} from '../../components';
import {
  getDDMMYYYYFormat,
  GLOBAL_FONT_FAMILY,
  HOME_INSURANCE_REMAINDERS,
  INSURANCE_PAY_TYPE,
  MORTGAGE_TYPES,
  parseDate,
  PROPERTY_TYPES,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const MortgageReviewDetails = ({onNext, goToStep}) => {
  const {customerId} = useSelector(state => state.userData);
  const {
    objectId,
    address,
    insuranceProvider,
    insuranceTypeIndex,
    policyNumber,
    interestRate,
    premiumAmount,
    expireDate,
    premiumFrequency,
    qucikName,
    contents,
    remainderFrequency,
  } = useSelector(state => state.addMortgageInformation);

  const {
    insuranceProviderId = '',
    insuranceProviderName = '',
    imageUrl = '',
  } = insuranceProvider || {};

  const handleEditDetails = () => {
    goToStep(1);
  };

  const dueDateReminderText = () => {
    return remainderFrequency.map(item => HOME_INSURANCE_REMAINDERS[item]).
        join(',\n');
  };

  const submitData = () => {
    let data = {
      'parentId': 'Insurance',
      'productId': 'Property',
      'customerId': customerId,
      'address': address,
      'productType': 'MortgageProtection',
      'contents': contents > -1 ? PROPERTY_TYPES[contents] : '',
      'premiumAmount': premiumAmount,
      'premiumFrequency': premiumFrequency > -1 ?
          INSURANCE_PAY_TYPE[premiumFrequency] :
          '',
      'insuranceProviderId': insuranceProviderId,
      'policyNumber': policyNumber,
      'mortgageType': contents > -1 ? PROPERTY_TYPES[contents] : '',
      'interestRate': interestRate,
      'expireDate': getDDMMYYYYFormat(expireDate),
      'insuranceProviderDetails': '0786543210',
      'qucikName': qucikName,
      'remainderMode': 'Yes',
      'remainderFrequency': {
        '_1week': remainderFrequency.includes(0) ? 'Yes' : 'No',
        '_2week': remainderFrequency.includes(1) ? 'Yes' : 'No',
        '_1month': remainderFrequency.includes(2) ? 'Yes' : 'No',
        '_2month': remainderFrequency.includes(3) ? 'Yes' : 'No',
      },
    };

    if (objectId) {
      data.objectId = objectId;

      axiosInstance.put(
          `/products/property/insurance/${objectId}/update?id=${customerId}`,
          JSON.stringify(data)).
          then(response => {
            if (response.status === 200) {
              Toast.showWithGravity('Successfully updated', Toast.LONG,
                  Toast.BOTTOM);
              onNext();
            } else Toast.showWithGravity('Something went', Toast.LONG,
                Toast.BOTTOM);
          }).
          catch(error => {
            console.log(error.response);
            if (error.response.status === 500) {
              Toast.showWithGravity('This is already added', Toast.LONG,
                  Toast.BOTTOM);
            }
          });
    } else {
      axiosInstance.post(`/products/property/insurance/add?id=${customerId}`,
          JSON.stringify(data)).
          then(response => {
            if (response.status === 200) {
              Toast.showWithGravity('Successfully added', Toast.LONG,
                  Toast.BOTTOM);
              onNext();
            } else Toast.showWithGravity('Something went', Toast.LONG,
                Toast.BOTTOM);
          }).
          catch(error => {
            console.log(error.response);
            if (error.response.status === 500) {
              Toast.showWithGravity('This is already added', Toast.LONG,
                  Toast.BOTTOM);
            }
          });
    }

  };

  return (
      <View style={globalStyles.mt40}>
        <View style={styles.headerView}>
          <Text style={styles.titleText}>Review your mortgage details</Text>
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
              <Text style={styles.titleTextStyle}>Mortgage provider</Text>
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
              <Text style={styles.titleTextStyle}>Mortgage policy number</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{policyNumber}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Mortgage cover type</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{insuranceTypeIndex > -1 ?
                  MORTGAGE_TYPES[insuranceTypeIndex] :
                  ''}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Mortgage expiry date</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{expireDate === null ?
                  '' :
                  parseDate(expireDate)}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Interest rate</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{interestRate !== '' ?
                  `${interestRate}% per annum` :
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
              <Text style={styles.insuranceName}>{premiumFrequency > -1 ?
                  INSURANCE_PAY_TYPE[premiumFrequency] :
                  ''}</Text>
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Insurance
                premium</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              {
                premiumAmount !== '' &&
                <Text style={styles.insuranceName}>£{premiumAmount}</Text>
              }
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.carDetailsItemView}>
            <View style={[styles.carDetailsItemLeftView]}>
              <Text style={styles.titleTextStyle}>Quick Name</Text>
            </View>
            <View style={styles.carDetailsItemRightView}>
              <Text style={styles.insuranceName}>{qucikName}</Text>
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
            text={'Confirm Policy Details'}
            buttonStyle={globalStyles.mt20}
            disabled={false}
            onPress={submitData}
        />
        <Button
            text="Edit Policy Details"
            buttonStyle={globalStyles.mt20}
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
    height: 29,
    width: 92,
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

export {MortgageReviewDetails};
