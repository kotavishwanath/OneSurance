import React, {useEffect, useState} from 'react';
import {Image, StatusBar, View} from 'react-native';
import {useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-simple-toast';
import MotorPolicyDetailedLayout
  from '../../components/saved_policy_detailed_layouts/MotorPolicyDetailedLayout';
import PropertyPolicyDetailedLayout
  from '../../components/saved_policy_detailed_layouts/PropertyPolicyDetailedLayout';
import HealthPolicyDetailedLayout
  from '../../components/saved_policy_detailed_layouts/HealthPolicyDetailedLayout';
import axiosInstance from '../../helpers/axiosInstance';
import {globalStyles} from '../../helpers/globalStyles';
import SpinnerImg from '../../../asserts/Images/Loader.gif';
import UtilityBillsDetailedLayout
  from '../../components/saved_policy_detailed_layouts/UtilityBillsDetailedLayout';
import WalletDetailedLayout from '../../components/saved_policy_detailed_layouts/WalletDetailedLayout';

const SavedPolicyDetailed = ({route, navigation}) => {
  const [policyData, setPolicyData] = useState({data: null, loading: true});
  const {customerId} = useSelector(state => state.userData);

  const {id, productId, from} = route.params;

  useEffect(() => {
    AsyncStorage.setItem('notificationData', '');
  });

  useEffect(() => {
    console.log("Your selected product id is "+productId)
    if (productId != 'Wallet'){
      getPolicyDetails();
    } else {
      getWalletDetails();
    }
  }, [id]);

  const getWalletDetails = () => {
    console.log("Wallet details fetch");
    setPolicyData(prevData => {
      return {
        ...prevData,
        loading: true,
      };
    });
    
    axiosInstance.get(
      `/products/wallet/${customerId}/${id}?id=${customerId}`).
      then(response => {
        console.log("----Wallet response---")
        console.log(response);
        const {status, data} = response;
        if (status === 200) {
          setPolicyData({
            data,
            loading: false,
          });
        } else {
          Toast.showWithGravity('Something went wrong', Toast.LONG,
              Toast.BOTTOM);
          setPolicyData(prevData => {
            return {
              ...prevData,
              loading: false,
            };
          });
        }
      }).
      catch(error => {
        console.log(error.response);
        Toast.showWithGravity(error.response.data.message, Toast.LONG,
            Toast.BOTTOM);
        setPolicyData(prevData => {
          return {
            ...prevData,
            loading: false,
          };
        });
      });
  };

  const getPolicyDetails = () => {
    console.log("Policy details fetch");
    setPolicyData(prevData => {
      return {
        ...prevData,
        loading: true,
      };
    });

    axiosInstance.get(
        `/products/common/get/policiesById/${productId}/${id}?id=${customerId}`).
        then(response => {
          console.log("----Policy's response---")
          console.log(response);
          const {status, data} = response;
          if (status === 200) {
            setPolicyData({
              data,
              loading: false,
            });
          } else {
            Toast.showWithGravity('Something went wrong', Toast.LONG,
                Toast.BOTTOM);
            setPolicyData(prevData => {
              return {
                ...prevData,
                loading: false,
              };
            });
          }
        }).
        catch(error => {
          console.log(error.response);
          Toast.showWithGravity(error.response.data.message, Toast.LONG,
              Toast.BOTTOM);
          setPolicyData(prevData => {
            return {
              ...prevData,
              loading: false,
            };
          });
        });
  };

  const handlePolicyDelete = () => {
    axiosInstance.delete(
        `/products/common/delete/policyById/${productId}/${id}?id=${customerId}`).
        then(response => {
          if (response.status === 200) {
            Toast.showWithGravity('Policy successfully deleted.', Toast.LONG,
                Toast.BOTTOM);
            navigation.goBack();
          } else Toast.showWithGravity(
              'Unable to delete the policy. Try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(() => {
          Toast.showWithGravity('Unable to delete the policy. Try again.',
              Toast.LONG, Toast.BOTTOM);
        });
  };

  const handleArchivePolicy = () => {
    axiosInstance.put(
        `/products/common/archive/policyById/${productId}/${id}?id=${customerId}`).
        then(response => {
          if (response.status === 200) {
            Toast.showWithGravity('Policy successfully archived.', Toast.LONG,
                Toast.BOTTOM);
            navigation.goBack();
          } else Toast.showWithGravity('Unable to archive policy. Try again.',
              Toast.LONG, Toast.BOTTOM);
        }).
        catch(() => {
          Toast.showWithGravity('Unable to archive policy. Try again.',
              Toast.LONG, Toast.BOTTOM);
        });
  };

  const {data, loading} = policyData;

  if (loading) {
    return (
        <View style={[globalStyles.fl1, globalStyles.aic, globalStyles.jcc]}>
          <StatusBar
              barStyle="light-content"
              backgroundColor="transparent"
              translucent={true}
          />
          {/* <ActivityIndicator size="large" color="red"/> */}
          <Image source={SpinnerImg} style={{width: 100, height: 100}}/>
        </View>
    );
  }

  console.log(productId);

  if (productId === 'Motor') {
    return (
        <MotorPolicyDetailedLayout
            data={data}
            onArchive={handleArchivePolicy}
            onDelete={handlePolicyDelete}
            actionFrom={from}
        />
    );
  } else if (productId === 'Property') {
    return (
        <PropertyPolicyDetailedLayout
            data={data}
            onArchive={handleArchivePolicy}
            onDelete={handlePolicyDelete}
            actionFrom={from}
        />
    );
  } else if (productId === 'Health') {
    return (
        <HealthPolicyDetailedLayout
            data={data}
            onArchive={handleArchivePolicy}
            onDelete={handlePolicyDelete}
            actionFrom={from}
        />
    );
  } else if (productId === 'Utilities') {
    return (
        <UtilityBillsDetailedLayout
            data={data}
            onArchive={handleArchivePolicy}
            onDelete={handlePolicyDelete}
            actionFrom={from}
        />
    );
  } else if (productId === 'Wallet') {
    return (
      <WalletDetailedLayout
            data={data}
            actionFrom={from} 
      />
    )
  }
};

export {SavedPolicyDetailed};
