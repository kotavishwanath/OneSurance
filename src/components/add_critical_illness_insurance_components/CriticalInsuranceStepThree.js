import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import PropTypes from 'prop-types';
import {GPProviderWithSearch} from '../gp_provider_with_search/GPProviderWithSearch';
import {Button} from '../index';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const styles = StyleSheet.create({
  // aist - Add insurance screen One
  aist: {
    marginTop: 40,
  },
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: '#222222',
  },
  aistSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: '#000000',
    marginTop: 15,
    marginBottom: 25,
  },
  aistAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 15,
    lineHeight: 24,
    // color: Platform.OS === 'ios' ? '#019ae8' : '#8660a5',
    color: 'rgb(9, 51, 82)',
    marginTop: 20,
    marginBottom: 15,
  },
  aistButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 30,
  },
});

const CriticalInsuranceStepThree = ({onNext}) => {

  const {gpAddress} = useSelector(state => state.addCriticalIllnessInsurance);
  const dispatch = useDispatch();

  const handleGPAddressChange = address => {
    dispatch({
      type: 'update_critical_illness_gp_address',
      payload: address,
    });
  };

  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Your GP details</Text>
        <Text style={styles.aistSubHeading}>Please provide us more details, and
          help to serve you better and create a great experience.</Text>
        <GPProviderWithSearch
            selectedGP={gpAddress}
            onChange={handleGPAddressChange}
            // onEnterManuallyClicked={onNext}
            autoCapitalize="characters"
        />
        {
          gpAddress !== '' && (
              <Button
                  text={'Continue'}
                  buttonStyle={styles.aistButton}
                  onPress={onNext}
              />
          )
        }
        <Pressable onPress={onNext}>
          <Text style={[styles.aistAnchorText, globalStyles.textCenter]}>Skip
            this step</Text>
        </Pressable>
      </View>
  );
};

CriticalInsuranceStepThree.propTypes = {
  onNext: PropTypes.func,
};

export {CriticalInsuranceStepThree};
