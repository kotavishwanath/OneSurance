import React, {useEffect, useState} from 'react';
import {BackHandler} from 'react-native';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {SplitProgressBar} from '../../components';
import {
  HomeEmergencyFinalBits,
  HomeEmergencyPolicyDetails,
  HomeEmergencyPostCode,
  HomeEmergencyReviewDetails,
  HomeEmergencySuccess,
} from '../../components/add_home_emergency';
import {globalStyles} from '../../helpers/globalStyles';
import {useDispatch, useSelector} from 'react-redux';
import {RESET_HOME_EMERGENCY_DATA} from '../../redux/actions/types';

const AddHomeEmergency = ({route, navigation}) => {
  const [stepIndex, setStepIndex] = useState(1);
  const {objectId} = useSelector(state => state.addHomeInsurance);
  const dispatch = useDispatch();
  const addPolicy = route?.params?.addPolicy ?? '';

  useEffect(() => {
    if (addPolicy) {
      dispatch({
        type: RESET_HOME_EMERGENCY_DATA,
      });
    }
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (stepIndex > 1) {
        if (stepIndex === 5) {
          objectId ? navigation.navigate('SavedPolicies') : navigation.goBack();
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
            <HomeEmergencyPostCode
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
      case 2:
        return (
            <HomeEmergencyPolicyDetails
                onNext={goToNextScreen}
            />
        );
      case 3:
        return (
            <HomeEmergencyFinalBits
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
      case 4:
        return (
            <HomeEmergencyReviewDetails
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
      case 5:
        return (
            <HomeEmergencySuccess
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
                  barcolor={'rgb(139, 109, 119)'}
              />
          )
        }
        {buildStepComponent()}
      </KeyboardAwareScrollView>
  );
};

export {AddHomeEmergency};
