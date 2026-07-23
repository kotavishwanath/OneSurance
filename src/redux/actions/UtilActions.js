import axiosInstance from '../../helpers/axiosInstance';
import {UPDATE_NOTIFICATIONS_LIST} from './types';
import Toast from 'react-native-simple-toast';

export const getNotificationsList = () => {
  return (dispatch, getState) => {
    const {customerId} = getState().userData;
    axiosInstance.get(
        `/notifications/get/customer/${customerId}/notifications?id=${customerId}`).
        then(response => {
          console.log(response);
          if (response.status === 200 && response.data) {
            const {notifications} = response.data;
            dispatch({
              type: UPDATE_NOTIFICATIONS_LIST,
              payload: notifications,
            });
          }
        }).
        catch(errors => {
          console.log(errors.response);
        });
  };
};

export const updateNotificationSeenStatus = (index) => {
  return (dispatch, getState) => {
    if (typeof index !== 'undefined' && index !== null) {
      const {
        userData: {customerId},
        util: {notificationsList},
      } = getState();

      let tempNotificationsList = [...notificationsList];
      tempNotificationsList[index].readStatus = true;

      axiosInstance.put(
          `/notifications/update/notification/readstatus?id=${customerId}`,
          JSON.stringify({
            id: tempNotificationsList[index].notificationId,
            readStatus: true,
          })).
          then(response => {
            console.log(response);
          }).
          catch(errors => {
            console.log(errors.response);
          });

      dispatch({
        type: UPDATE_NOTIFICATIONS_LIST,
        payload: tempNotificationsList,
      });
    }
  };
};

export const deleteNotification = notificationId => {
  return (dispatch, getState) => {
    const {userData: {customerId}, util: {notificationsList}} = getState();
    axiosInstance.delete(
        `/notifications/delete/notification/${notificationId}?id=${customerId}`).
        then(response => {
          if (response.status === 200) {
            Toast.showWithGravity('Notification successfully deleted',
                Toast.LONG, Toast.BOTTOM);
            const filteredNotificationsList = notificationsList.filter(
                item => item.idAsString !== notificationId);
            dispatch({
              type: UPDATE_NOTIFICATIONS_LIST,
              payload: filteredNotificationsList,
            });
          } else Toast.showWithGravity('Something went', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(() => {
          Toast.showWithGravity('Something went', Toast.LONG, Toast.BOTTOM);
        });
  };
};
