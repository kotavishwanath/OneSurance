import React from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import {GLOBAL_FONT_FAMILY, POLICIES_COLOR_SCHEMA} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import ProfileImage from '../../../asserts/Images/ProfileImage.png';
import Profile_Dashboard
  from '../../../asserts/Images/dashboard_images/Profile_Dashboard.png';
import DigitalMonitor
  from '../../../asserts/Images/dashboard_images/DigitalMonitor_Dashboard.png';
import Wallet
  from '../../../asserts/Images//dashboard_images/DigitalWallet_Dashboard.png';
import DashboardBackground
  from '../../../asserts/Images/DashboardBackground.png';
import BiPlus from '../../../asserts/Images/BiPlus.png';

const Dashboard = ({navigation}) => {
  const {title, firstName, lastName, emailId, dob} = useSelector(
      state => state.userData);

  const getProfileCompletePercentage = () => {
    let percentage = 0;
    if (title !== '') {
      percentage += 20;
    }
    if (firstName !== '') {
      percentage += 20;
    }
    if (lastName !== '') {
      percentage += 20;
    }
    if (emailId !== '') {
      percentage += 20;
    }
    if (dob !== null) {
      percentage += 20;
    }
    return percentage;
  };

  const completeProfileClick = () => {
    navigation.navigate('YourPersonalDetails');
  };

  const seeAllClick = () => {
    console.log('See all');
  };

  const categoriesClicked = () => {
    navigation.navigate('Categories');
  };

  const carInsuranceClicked = () => {
    console.log('Car Insurcnace clicked');
    navigation.navigate('AddCarInsurance');
  };

  const bikeInsuracneClicked = () => {
    console.log('Bike Insurcnace clicked');
    navigation.navigate('AddBikeInsurance');
  };

  const healthInsuranceClicked = () => {
    console.log('Health Insurance clicked');
    navigation.navigate('AddHealthInsurance');
  };

  const homeInsuranceClicked = () => {
    console.log('Home Insurance Clicked');
    navigation.navigate('AddHomeInsurance');
  };

  const mortgageInformationClicked = () => {
    console.log('Mortgage Information Clicked');
    navigation.navigate('AddMortgageInformation');
  };

  const categoryDashboardClicked = (index) => {
    switch (index) {
      case 0:
        navigation.navigate('Categories', {screen: 'MotorInsuranceDashboard'});
        break;
      case 1:
        navigation.navigate('Categories',
            {screen: 'PropertyInsuranceDashboard'});
        break;
      case 2:
        navigation.navigate('Categories', {screen: 'HealthInsuranceDashboard'});
        break;
      case 3:
        navigation.navigate('Categories', {screen: 'UtilityDashboard'});
        break;
      case 4:
        navigation.navigate('Categories', {screen: 'FinanaceDashboard'});
        break;
      case 5:
        navigation.navigate('Categories',
            {screen: 'BusinessInsurancesDashboard'});
        break;
      default:
        break;
    }
  };

  const getUserName = () => {
    if (firstName === '' && lastName === '') {
      return 'Onesurance';
    } else return `${firstName} ${lastName}`;
  };

  const digitalMonitorClicked = () => {
    navigation.navigate('DigitalMonitorNewUser');
  };

  const digitalWalletClicked = () => {
    navigation.navigate('DigitalWallet');
  };

  const logoSize = (width, height) => {
    // https://stackoverflow.com/questions/36028906/image-alignment-when-using-resizemode-contain
    var maxWidth = 110;
    var maxHeight = 30;

    if (width >= height) {
      var ratio = maxWidth / width;
      var h = Math.ceil(ratio * height);

      if (h > maxHeight) {
        // Too tall, resize
        var ratio = maxHeight / height;
        var w = Math.ceil(ratio * width);
        var ret = {
          'width': w,
          'height': maxHeight,
        };
      } else {
        var ret = {
          'width': maxWidth,
          'height': h,
        };
      }

    } else {
      var ratio = maxHeight / height;
      var w = Math.ceil(ratio * width);

      if (w > maxWidth) {
        var ratio = maxWidth / width;
        var h = Math.ceil(ratio * height);
        var ret = {
          'width': maxWidth,
          'height': h,
        };
      } else {
        var ret = {
          'width': w,
          'height': maxHeight,
        };
      }
    }

    return ret;
  };
  /*
    const digitalWalletClicked = () =>
        Alert.alert(
            'Digital Wallet',
            'This feature will be in soon time, keep looking for an update',
            [
              {
                text: 'Cancel',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',
              },
            ],
            {
              cancelable: false,
            },
        );
  */

  const profileCompletionPercent = getProfileCompletePercentage();

  return (
      <ScrollView
          contentContainerStyle={[
            globalStyles.flgr1,
            globalStyles.containerColor]}>
        <StatusBar
            barStyle="light-content"
            backgroundColor="transparent"
            translucent={true}
        />
        <ImageBackground
            source={DashboardBackground}
            style={{resizeMode: 'contain', aspectRatio: 1}}
        />
        <View style={styles.profileContainer}>
          <Image
              source={ProfileImage}
              style={{width: 77, height: 77, marginTop: 27}}
          />
          <Text style={styles.welcomeText}>Welcome to{firstName === '' &&
          lastName === '' ? '' : ' Onesurance'}</Text>
          <Text adjustsFontSizeToFit style={styles.profileNameText}
                numberOfLines={1}
                ellipsizeMode="tail">{getUserName()}</Text>
          {
            profileCompletionPercent !== 100 && (
                <View style={styles.profileStatusView}>
                  <View style={styles.percentBackgroundView}>
                    <LinearGradient
                        start={{x: 0, y: 0}}
                        end={{x: 0, y: 1}}
                        colors={[
                          'rgba(250,210,108,1)',
                          'rgba(255,168,0,1)',
                        ]}
                        style={[
                          styles.filledPercentColor,
                          {width: `${profileCompletionPercent}%`}]}
                    />
                  </View>
                  <Text
                      style={styles.profilePercentText}>{profileCompletionPercent}%
                    complete</Text>
                </View>
            )
          }
          {
            profileCompletionPercent !== 100 && (
                <>
                  <Text style={styles.welcomeMessage}>To get the best app
                    experience, complete your profile.</Text>
                  <Pressable style={styles.completeProfileView}
                             onPress={completeProfileClick}>
                    <Text style={styles.completeProfileText}>Complete Your
                      Profile</Text>
                  </Pressable>
                </>
            )
          }
        </View>
        <Pressable onPress={categoriesClicked}>
          <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              colors={['rgb(104, 58, 111)', 'rgb(9, 51, 82)']}
              style={styles.addingPoliciesView}
          >
            <Image source={BiPlus} style={{width: 36, height: 36}}/>
            <Text style={styles.addingPolicyText}>Start adding your policy
              documents</Text>
          </LinearGradient>
        </Pressable>
        {profileCompletionPercent === 100 && (
            <View style={[styles.subTitleView, {marginTop: 38}]}>
              <Text style={styles.subTitleText}>Add or monitor all your
                insurances</Text>
            </View>
        )}
        {profileCompletionPercent !== 100 && (
            <View style={styles.subTitleView}>
              <Text style={styles.subTitleText}>Add or monitor all your
                insurances</Text>
            </View>
        )}
        <View style={styles.dashboardContent}>
          <View style={styles.dashboardInsurancesGrid}>
            {
              [1, 2, 3, 4].map((item, index) => {
                const {
                  text,
                  color,
                  topColor,
                  bottomColor,
                  imagePath,
                  bgColor,
                } = POLICIES_COLOR_SCHEMA[index];
                return (
                    <Pressable
                        style={styles.dashboardInsurancesGridItem}
                        onPress={() => categoryDashboardClicked(index)}
                        key={index}
                    >
                      <View
                          style={{
                            padding: 25,
                            borderRadius: 8,
                            backgroundColor: bgColor,
                          }}
                      >
                        <Image
                            style={styles.dashboardInsurancesGridItemImage}
                            resizeMode={'contain'}
                            source={imagePath}
                        />
                        <Text
                            style={[
                              styles.dashboardInsurancesGridItemText,
                              {color},
                            ]}
                        >{text}</Text>
                      </View>
                    </Pressable>
                );
              })
            }
          </View>
        </View>
        <View style={{
          paddingVertical: 30,
          paddingHorizontal: 16,
          // borderRadius: 8,
          backgroundColor: 'rgb(242, 243, 250)',
          // padding: 10,
          // flex: 1,
        }}>
          <View style={{backgroundColor: 'white', borderRadius: 8}}>
            {
              profileCompletionPercent !== 100 && (
                  <>
                    <Pressable onPress={completeProfileClick} style={{
                      flexDirection: 'row',
                      paddingLeft: 15,
                      paddingRight: 10,
                      paddingVertical: 20,
                    }}>
                      <View style={{width: '40%'}}>
                        <Image
                            source={Profile_Dashboard}
                            style={{
                              width: 100,
                              height: 100,
                              resizeMode: 'contain',
                            }}
                        />
                      </View>
                      <View style={{width: '50%'}}>
                        <Text style={styles.dashboardCYPRightHeading}>Complete
                          your
                          profile</Text>
                        <Text style={styles.dashboardCYPRightSubHeading}>To
                          give you the best experience on this app, please
                          complete your profile.</Text>
                      </View>
                      <View style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                        <Feather
                            name="chevron-right"
                            color={'rgb(102, 102, 102)'}
                            size={25}
                        />
                      </View>
                    </Pressable>
                    <View style={{
                      height: 3,
                      backgroundColor: 'rgb(242, 243, 250)',
                    }}/>
                  </>
              )
            }
            <Pressable onPress={digitalWalletClicked} style={{
              flexDirection: 'row',
              paddingLeft: 20,
              paddingRight: 10,
              paddingVertical: 20,
            }}>
              <View style={{width: '40%'}}>
                <Image
                    source={Wallet}
                    style={{width: 100, height: 100, resizeMode: 'contain'}}
                />
              </View>
              <View style={{width: '50%'}}>
                <Text style={styles.dashboardCYPRightHeading}>Digital
                  Wallet</Text>
                <Text style={styles.dashboardCYPRightSubHeading}>Add your
                  Passport and Driving licenses and use it as a valid ID
                  proof.</Text>
              </View>
              <View style={{
                justifyContent: 'center',
                alignItems: 'flex-end',
                alignContent: 'flex-end',
                flex: 1,
              }}>
                <Feather
                    name="chevron-right"
                    color={'rgb(102, 102, 102)'}
                    size={25}
                />
              </View>
            </Pressable>
            <View style={{height: 3, backgroundColor: 'rgb(242, 243, 250)'}}/>
            <Pressable onPress={digitalMonitorClicked} style={{
              flexDirection: 'row',
              paddingLeft: 20,
              paddingRight: 10,
              paddingVertical: 20,
            }}>
              <View style={{width: '40%'}}>
                <Image
                    source={DigitalMonitor}
                    style={{width: 100, height: 100, resizeMode: 'contain'}}
                />
              </View>
              <View style={{width: '50%'}}>
                <Text style={styles.dashboardCYPRightHeading}>Digital
                  Monitor</Text>
                <Text style={styles.dashboardCYPRightSubHeading}>See how much
                  you are spending on yearly basis for all your insurances and
                  other payments.</Text>
              </View>
              <View style={{
                justifyContent: 'center',
                alignItems: 'flex-end',
                alignContent: 'flex-end',
                flex: 1,
              }}>
                <Feather
                    name="chevron-right"
                    color={'rgb(102, 102, 102)'}
                    size={25}
                />
              </View>
            </Pressable>
          </View>
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -380,
  },
  welcomeText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    marginTop: 16,
    color: '#ffffff',
  },
  profileNameText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Bold,
    fontSize: 45,
    marginTop: 6,
    color: '#ffffff',
    paddingHorizontal: 15,
  },
  profileStatusView: {
    marginTop: 7,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profilePercentText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    marginLeft: 21,
    fontSize: 12,
    color: 'rgba(255,255,255,1)',
  },
  percentBackgroundView: {
    width: '36%',
    borderRadius: 20,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.37)',
  },
  filledPercentColor: {
    height: '100%',
    borderRadius: 20,
  },
  welcomeMessage: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 12,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    marginTop: 23,
    marginHorizontal: 32,
  },
  completeProfileText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 12,
    textAlign: 'center',
    color: '#ffffff',
    lineHeight: 14,
  },
  completeProfileView: {
    borderColor: '#ffffff',
    borderWidth: 0.8,
    borderRadius: 15,
    width: '40%',
    marginTop: 23,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  addingPoliciesView: {
    backgroundColor: 'rgba(20, 51, 73, 1)',
    marginTop: 28,
    height: 78,
    marginLeft: 18,
    marginRight: 18,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomButton: {
    width: 230,
    alignSelf: 'center',
    marginTop: 40,
  },
  addingPolicyText: {
    lineHeight: 20,
    marginLeft: 19,
    fontSize: 16,
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    color: '#ffffff',
    width: '50%',
  },
  subTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 20,
    marginTop: 40,
  },
  subTitleView: {
    width: '100%',
    marginLeft: 18,
  },
  dashboardContent: {
    padding: 16,
  },
  dashboardInsurancesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 25,
  },
  dashboardInsurancesGridItem: {
    width: '49%',
    // padding: 25,
    marginBottom: 7,
    // borderRadius: Platform.OS === 'ios' ? 6 : 2,
  },
  dashboardInsurancesGridItemImage: {
    width: 32,
    height: 32,
    // marginLeft: -10,
    // marginBottom: 10,
  },
  dashboardInsurancesGridItemText: {
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
    fontSize: 18,
    lineHeight: 20,
    letterSpacing: -0.27,
    marginTop: 5,
  },
  dashboardCYP: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 20,
    paddingHorizontal: 15,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: 15,
  },
  dashboardCYPIconView: {
    width: '40%',
    alignItems: 'center',
  },
  dashboardCYPContentView: {
    width: '60%',
    alignItems: 'flex-start',
  },
  dashboardCYPRightHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 22,
    letterSpacing: -0.33,
    color: 'rgb(51, 51, 51)',
  },
  dashboardCYPRightSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    color: 'rgb(51, 51, 51)',
    marginTop: 5,
  },
  miniPercentBackgroundView: {
    width: '70%',
    borderRadius: 20,
    height: 6,
    backgroundColor: 'rgb(229, 229, 229)',
  },
  miniFilledPercentColor: {
    height: '100%',
    borderRadius: 20,
  },
  miniFilledPercentText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
    color: 'rgb(153, 153, 153)',
    marginTop: 8,
  },
});

export {Dashboard};
