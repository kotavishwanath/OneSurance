import React, {useEffect, useState} from 'react';
import {BackHandler} from 'react-native';
import {SplitProgressBar} from '../../components';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {globalStyles} from '../../helpers/globalStyles';
import {
  BroadbandBillsDetails,
  BroadbandBillsFinalBits,
  BroadbandBillsPostcode,
  BroadbandBillsReviewDetails,
  BroadbandBillsSuccess,
} from '../../components/add_broadband_bills';
import {RESET_BROADBAND_BILLS_DATA} from '../../redux/actions/types';
import {useDispatch} from 'react-redux';

const AddBroadbandBills = ({route, navigation}) => {
  const [stepIndex, setStepIndex] = useState(1);
  const dispatch = useDispatch();
  const addPolicy = route?.params?.addPolicy ?? '';

  useEffect(() => {
    if (addPolicy) {
      dispatch({
        type: RESET_BROADBAND_BILLS_DATA,
      });
    }
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (stepIndex > 1) {
        if (stepIndex === 5) {
          dispatch({
            type: RESET_BROADBAND_BILLS_DATA,
          });
          navigation.goBack();
        } else setStepIndex(prevState => prevState - 1);
      } else navigation.goBack();
      return true;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress',
        backAction);
    return () => backHandler.remove();
  }, [stepIndex]);

  useEffect(() => {
    return navigation.addListener('beforeRemove', e => {
      if (stepIndex > 1) {
        if (stepIndex === 5) {
          dispatch({
            type: RESET_BROADBAND_BILLS_DATA,
          });
          return null;
        } else {
          e.preventDefault();
          setStepIndex(prevState => prevState - 1);
        }
      }
    });
  }, [stepIndex]);

  const goToNextScreen = () => {
    setStepIndex(index => index + 1);
  };

  const goToStep = index => {
    setStepIndex(index);
  };

  const getCurrentStep = () => {
    switch (stepIndex) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 3:
        return 3;
      case 4:
        return 4;
      case 5:
        return 5;
      default:
        return 0;
    }
  };

  const buildStepComponent = () => {
    switch (stepIndex) {
      case 1:
        return (
            <BroadbandBillsPostcode
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
      case 2:
        return (
            <BroadbandBillsDetails
                onNext={goToNextScreen}
            />
        );
      case 3:
        return (
            <BroadbandBillsFinalBits
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
      case 4:
        return (
            <BroadbandBillsReviewDetails
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
      case 5:
        return (
            <BroadbandBillsSuccess
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
    }
  };

  return (

      <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            globalStyles.flgr1,
            globalStyles.p18,
            globalStyles.containerColor]}
      >
        {
          getCurrentStep() <= 4 && (
              <SplitProgressBar
                  stepCount={getCurrentStep()}
                  totalSteps={4}
                  barcolor={'rgb(151, 98, 15)'}
              />
          )
        }
        {buildStepComponent()}
      </KeyboardAwareScrollView>

  );
};

export {AddBroadbandBills};
