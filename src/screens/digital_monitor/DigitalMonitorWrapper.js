import React from 'react';
import {useSelector} from 'react-redux';
import {DigitalMonitor} from './DigitalMonitor';
import {DigitalMonitorNewUser} from './DigitalMonitorNewUser';

const DigitalMonitorWrapper = (props) => {
  const {dashboardData} = useSelector(state => state.util);

  if (dashboardData && dashboardData.AllPolicyCount[0] > 0) {
    return <DigitalMonitor {...props}/>;
  } else return <DigitalMonitorNewUser {...props}/>;
};

export default DigitalMonitorWrapper;
