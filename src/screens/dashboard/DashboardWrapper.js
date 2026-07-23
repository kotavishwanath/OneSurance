import React, {useEffect, useState} from 'react';
import {Image, StatusBar, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Dashboard, DashboardFilled} from '../index';
import axiosInstance from '../../helpers/axiosInstance';
import {UPDATE_DASHBOARD_DATA} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';
import SpinnerImg from '../../../asserts/Images/Loader.gif';

const DashboardWrapper = ({navigation}) => {
  const [loading, setLoading] = useState(true);
  const {userData: {customerId}, util: {dashboardData}} = useSelector(
      state => state);
  const dispatch = useDispatch();

  useEffect(() => {
    return navigation.addListener('focus', () => {
      getDashboardData();
    });
  }, []);

  const getDashboardData = () => {
    setLoading(true);
    axiosInstance.get(
        `/products/common/active/policies/${customerId}?id=${customerId}`).
        then(response => {
          console.log(response);
          const {status, data} = response;
          if (status === 200) {
            setLoading(false);
            dispatch({
              type: UPDATE_DASHBOARD_DATA,
              payload: data,
            });
          } else setLoading(false);
        }).
        catch(() => setLoading(false));
  };

  if (loading) {
    return (
        <View style={[globalStyles.fl1, globalStyles.aic, globalStyles.jcc]}>
          <StatusBar
              barStyle="light-content"
              backgroundColor="transparent"
              translucent={true}
          />
          <Image source={SpinnerImg} style={{width: 100, height: 100}}/>
        </View>
    );
  }

  if (dashboardData && dashboardData.AllPolicyCount[0] > 0) {
    return <DashboardFilled navigation={navigation} data={dashboardData}/>;
  } else return <Dashboard navigation={navigation}/>;
};

export default DashboardWrapper;
