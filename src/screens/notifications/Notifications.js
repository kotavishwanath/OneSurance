import React, {useState} from 'react';
import {
  Image,
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import Modal from 'react-native-modal';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons
  from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  deleteNotification,
  updateNotificationSeenStatus,
} from '../../redux/actions/UtilActions';
import {GLOBAL_FONT_FAMILY, POLICIES_COLOR_SCHEMA} from '../../helpers/utils';
import CategoryHeaderSquareBottom
  from '../../../asserts/Images/CategoryHeaderSquareBottom.png';
import {globalStyles} from '../../helpers/globalStyles';

const Notifications = ({navigation}) => {
  const [showModalPopUp, setShowModalPopUp] = useState(false);
  const [selectedNotificationId, setSelectedNotificationId] = useState('');
  const {notificationsList} = useSelector(state => state.util);
  const dispatch = useDispatch();

  const closeModal = () => {
    setShowModalPopUp(false);
    setSelectedNotificationId('');
  };

  const getCategoryIndex = (title) => {
    switch (title) {
      case 'Motor':
        return '0';
      case 'Health':
        return '2';
      case 'Property':
        return '1';
      case 'Business':
        return '5';
      case 'Finances':
        return '4';
      case 'Utilities':
        return '3';
      case 'Wallet':
        return '6';
      default:
        return '0';
    }
  };

  const deleteCurrentNotification = () => {
    if (selectedNotificationId) {
      dispatch(deleteNotification(selectedNotificationId));
      setShowModalPopUp(false);
    }
  };

  return (
      <ScrollView style={globalStyles.containerColor}>
        <StatusBar
            barStyle="light-content"
            backgroundColor="transparent"
            translucent={true}
        />
        <ImageBackground
            source={CategoryHeaderSquareBottom}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
              // borderBottomLeftRadius: 40,
              // borderBottomRightRadius: 40,
            }}
        />
        <Text style={styles.titleText}>Notifications</Text>
        <Text style={styles.subTitleText}>Rest you can do on your app, list of
          links for the areas you can do on the app.</Text>
        <View style={styles.notificationsContainer}>
          {
            notificationsList.map((item, index) => {
              console.log(item);
              const {
                idAsString,
                title,
                message,
                productId,
                policyId,
                productType,
              } = item;

              const redirectToSavedPolicyDetailedScreen = () => {
                dispatch(updateNotificationSeenStatus(index));
                navigation.navigate('NFPolicyDetailed', {
                  id: policyId,
                  from: 'Notifications',
                  productId,
                });
              };

              const showNotificationOptions = () => {
                setSelectedNotificationId(idAsString);
                setShowModalPopUp(true);
              };

              const {imagePath} = POLICIES_COLOR_SCHEMA[getCategoryIndex(
                  productId)].subCategory[productType];

              return (
                  <Pressable
                      style={styles.notificationTile}
                      key={idAsString}
                      onPress={redirectToSavedPolicyDetailedScreen}
                  >
                    <View style={styles.notificationTypeView}>
                      <Image
                          source={imagePath}
                          style={styles.motoringIcon}
                          resizeMode="contain"
                      />
                      <Pressable onPress={showNotificationOptions}>
                        <MaterialCommunityIcons
                            name="dots-horizontal"
                            color="gray"
                            size={25}
                        />
                      </Pressable>
                    </View>
                    <Text style={styles.notificationTitleText}>{title}</Text>
                    <View style={styles.notificationMessageView}>
                      <Text style={styles.messageText}>{message}</Text>
                    </View>
                  </Pressable>
              );
            })
          }
        </View>
        <Modal
            style={styles.sdActionsModal}
            isVisible={showModalPopUp}
            useNativeDriver={true}
            swipeDirection={['up', 'down', 'left', 'right']}
            onBackdropPress={closeModal}
            onBackButtonPress={closeModal}
        >
          <View style={styles.sdActionsModalInner}>
            <View style={styles.sdActionsModalDragLine}/>
            <Pressable
                style={styles.sdActionsModalItem}
                onPress={deleteCurrentNotification}
            >
              <Feather name="trash" style={styles.sdActionsModalItemIcon}/>
              <View style={globalStyles.ml20}>
                <Text style={styles.deleteNotificationTitleText}>Delete</Text>
                <Text style={styles.deleteNotificationSubTitleText}>Delete this
                  notification</Text>
              </View>
            </Pressable>
            <Pressable
                style={styles.sdActionsModalLastItem}
                onPress={() => console.log('Coming')}
            >
              <Feather name="settings" style={styles.sdActionsModalItemIcon}/>
              <Text style={styles.sdActionsModalItemText}>View settings</Text>
            </Pressable>
          </View>
        </Modal>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Bold,
    fontSize: 26,
    marginTop: -170,
    color: '#ffffff',
    marginLeft: 18,
  },
  subTitleText: {
    marginTop: 12,
    marginLeft: 18,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    marginRight: 40,
    marginBottom: 29,
    color: '#ffffff',
  },
  notificationsContainer: {
    padding: 18,
  },
  notificationTile: {
    backgroundColor: '#ffffff',
    marginBottom: 8,
    borderRadius: 8,
  },
  notificationTypeView: {
    flexDirection: 'row',
    marginTop: 15,
    marginHorizontal: 20,
    justifyContent: 'space-between',
  },
  motoringIcon: {
    width: 26,
    height: 17,
  },
  notificationTitleText: {
    marginLeft: 20,
    marginRight: 50,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'left',
    letterSpacing: -0.02,
    marginTop: -5,
    marginBottom: 6,
  },
  notificationMessageView: {
    flexDirection: 'row',
    marginBottom: 18,
    marginHorizontal: 20,
    // backgroundColor: 'red',
    // height: 10
  },
  messageText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    color: 'rgb(102, 102, 102)',
    fontSize: 14,
    textAlign: 'left',
    lineHeight: 18,
    letterSpacing: -0.02,
    marginRight: 29,
    flex: 1,
  },
  notificationArrivedTimeText: {
    width: 30,
    height: 20,
    // marginRight: 15,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 11,
    lineHeight: 18,
    letterSpacing: -0.02,
    color: 'rgb(153, 153, 153)',
    textAlign: 'right',
  },
  sdActionsModal: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
  sdActionsModalInner: {
    width: '95%',
    alignSelf: 'center',
    backgroundColor: 'white',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  sdActionsModalDragLine: {
    width: 70,
    height: 4,
    alignSelf: 'center',
    borderRadius: 4,
    backgroundColor: 'rgb(210, 210, 210)',
    marginBottom: 15,
  },
  sdActionsModalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  sdActionsModalLastItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
    ...Platform.select({
      ios: {
        marginBottom: 35,
      },
    }),
  },
  sdActionsModalItemIcon: {
    fontSize: 20,
    color: 'rgb(51, 51, 51)',
  },
  sdActionsModalItemText: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    letterSpacing: -0.23,
    color: 'rgb(51, 51, 51)',
    marginLeft: 20,
  },
  deleteNotificationTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    letterSpacing: -0.23,
    color: 'rgb(51, 51, 51)',
  },
  deleteNotificationSubTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 13,
    lineHeight: 19,
    letterSpacing: 0,
    color: 'rgb(102, 102, 102)',
  },
});

export {Notifications};
