import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import PropTypes from 'prop-types';
import {
  Button,
  FloatingLabelTextInput,
  InsuranceProviderSelect,
  RadioGroupWithTitle,
} from '../..';
import {getMoreCarInsurancePolicyDetailsReselector} from '../../../redux/selectors';
import {
  UPDATE_CAR_INSURANCE_COVER_TYPE,
  UPDATE_CAR_INSURANCE_PAY_TYPE,
  UPDATE_CAR_INSURANCE_PRICE,
  UPDATE_CAR_INSURANCE_PROVIDER,
  UPDATE_CAR_POLICY_NUMBER,
} from '../../../redux/actions/types';
import {
  GLOBAL_FONT_FAMILY,
  INSURANCE_PAY_TYPE,
  TYPES_OF_INSURANCE,
} from '../../../helpers/utils';
import {globalStyles} from '../../../helpers/globalStyles';
import Icon from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  // aist - Add insurance screen three
  aist: {
    marginTop: 25,
  },
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 18,
    lineHeight: 22,
    color: 'rgb(34,34,34)',
  },
  aistSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: 'rgb(0, 0, 0)',
    marginTop: 8,
    marginBottom: 15,
  },
  aistButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 25,
  },
  aistAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 15,
    lineHeight: 24,
    // color: Platform.OS === 'ios' ? '#019ae8' : '#8660a5',
    color: 'rgb(9, 51, 82)',
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 50,
  },
});

const StepThree = ({onNext}) => {
  // const [yearlyPremium, setYearlyPremium] = useState(0);
  const {
    insuranceProvider,
    insuranceCoverTypeIndex,
    policyNumber,
    insurancePrice,
    insurancePayTypeIndex,
  } = useSelector(state => getMoreCarInsurancePolicyDetailsReselector(state));
  const dispatch = useDispatch();

  const handleInsuranceProviderChange = (data) => {
    dispatch({
      type: UPDATE_CAR_INSURANCE_PROVIDER,
      payload: data,
    });
  };

  const handleInsuranceCoverTypeChange = index => {
    dispatch({
      type: UPDATE_CAR_INSURANCE_COVER_TYPE,
      payload: index,
    });
  };

  const handlePolicyNumberChange = (attrName, value) => {
    dispatch({
      type: UPDATE_CAR_POLICY_NUMBER,
      payload: value,
    });
  };

  const handleInsurancePriceChange = (attrName, value) => {
    dispatch({
      type: UPDATE_CAR_INSURANCE_PRICE,
      payload: value,
    });
  };

  const handleInsurancePayTypeIndexChange = index => {
    dispatch({
      type: UPDATE_CAR_INSURANCE_PAY_TYPE,
      payload: index,
    });
  };

  const getYearlyPremium = () => {
    return insurancePrice === '' ? 0 : parseFloat(insurancePrice) * 12;
  };

  const yearlyPremium = getYearlyPremium();
  console.log('Index: ' + typeof insurancePayTypeIndex);
  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>More policy details</Text>
        <Text style={styles.aistSubHeading}>Fill in your details to get a better
          experience across the app.</Text>
        <InsuranceProviderSelect
            category="Motor"
            subCategory="Car"
            data={insuranceProvider}
            onChange={handleInsuranceProviderChange}
        />
        <RadioGroupWithTitle
            title={'Type of insurance cover'}
            style={globalStyles.mt25}
            data={TYPES_OF_INSURANCE}
            selectedIndex={insuranceCoverTypeIndex}
            onChange={handleInsuranceCoverTypeChange}
        />
        <FloatingLabelTextInput
            value={policyNumber}
            attrName={'policyNumber'}
            title={'Policy Number'}
            textInputContainerStyle={globalStyles.mt15}
            isValid={null}
            otherTextInputProps={{
              maxLength: 13,
            }}
            updateMasterState={handlePolicyNumberChange}
        />
        <RadioGroupWithTitle
            title="How you pay for your insurance?"
            style={globalStyles.mt25}
            data={INSURANCE_PAY_TYPE}
            selectedIndex={insurancePayTypeIndex}
            onChange={handleInsurancePayTypeIndexChange}
        />
        {
          insurancePayTypeIndex === 0 && (
              <View>
                <FloatingLabelTextInput
                    attrName="insurancePrice"
                    title="Your Monthly premium (£)"
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    value={insurancePrice}
                    disablePaste={true}
                    updateMasterState={handleInsurancePriceChange}
                />
                <View style={[
                  globalStyles.fdr,
                  globalStyles.mt8,
                  globalStyles.mh10,
                  globalStyles.aic]}>
                  <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
                  <Text style={[
                    globalStyles.ml10,
                    {color: 'rgb(102, 102, 102)'}]}>Based on this your yearly
                    premium will be: £{yearlyPremium}</Text>
                </View>
              </View>
          )
        }
        {
          insurancePayTypeIndex === 1 && (
              <View>
                <FloatingLabelTextInput
                    attrName="insurancePrice"
                    title="Your Yearly premium (£)"
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    value={insurancePrice}
                    disablePaste={true}
                    updateMasterState={handleInsurancePriceChange}
                />
                <View style={[
                  globalStyles.fdr,
                  globalStyles.mt8,
                  globalStyles.mh10,
                  globalStyles.aic]}>
                  <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
                  <Text style={[
                    globalStyles.ml10,
                    {color: 'rgb(102, 102, 102)'}]}>Based on this your yearly
                    premium will be: £{insurancePrice === '' ?
                        0 :
                        insurancePrice}</Text>
                </View>
              </View>
          )
        }
        <Button
            text={'Continue'}
            buttonStyle={styles.aistButton}
            onPress={onNext}
        />
        <Pressable onPress={onNext}>
          <Text style={styles.aistAnchorText}>Skip this step</Text>
        </Pressable>
      </View>
  );
};

StepThree.propTypes = {
  onNext: PropTypes.func,
};

export {StepThree};
