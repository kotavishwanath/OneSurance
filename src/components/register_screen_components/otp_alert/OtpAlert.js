import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {getRegisterOtpDataReselector} from '../../../redux/selectors';
import {UPDATE_ALERT_DATA} from '../../../redux/actions/types';
import {GLOBAL_FONT_FAMILY} from '../../../helpers/utils';

const styles = StyleSheet.create({
  alertView: {
    width: '100%',
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertSuccessView: {
    backgroundColor: '#00a06b',
  },
  alertErrorView: {
    backgroundColor: '#ed132c',
  },
  alertText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
    color: '#ffffff',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
});

const OtpAlert = () => {
  const {type, text} = useSelector(
      state => getRegisterOtpDataReselector(state));
  const dispatch = useDispatch();

  useEffect(() => {
    disableAlert();
  }, [type]);

  const disableAlert = () => {
    if (type === 'success' || type === 'error') {
      setTimeout(() => {
        dispatch({
          type: UPDATE_ALERT_DATA,
          payload: {
            type: null,
            text: '',
          },
        });
      }, 5000);
    }
  };

  const buildStyles = () => {
    if (type === null) {
      return styles.alertView;
    } else if (type === 'success') {
      return [styles.alertView, styles.alertSuccessView];
    } else if (type === 'error') {
      return [styles.alertView, styles.alertErrorView];
    }
  };

  return (
      <View style={buildStyles()}>
        <Text style={styles.alertText}>{text}</Text>
      </View>
  );
};

export {OtpAlert};
