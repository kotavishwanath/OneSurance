import React, {useEffect, useState} from 'react';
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
import moment from 'moment';
import DashboardBackground
  from '../../../asserts/Images/DashboardBackgroundSmall.png';
import ProfileImage from '../../../asserts/Images/ProfileImage.png';
import Profile_Dashboard
  from '../../../asserts/Images/dashboard_images/Profile_Dashboard.png';
import DigitalMonitor
  from '../../../asserts/Images/dashboard_images/DigitalMonitor_Dashboard.png';
import Wallet
  from '../../../asserts/Images/dashboard_images/DigitalWallet_Dashboard.png';
import DealsIcon from '../../../asserts/Images/teenyicons_discount-outline.png';
import LinearGradient from 'react-native-linear-gradient';
import {GLOBAL_FONT_FAMILY, POLICIES_COLOR_SCHEMA} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {InsurancePolicyCard} from '../../components/insurance_policy_card/InsurancePolicyCard';
import {CommonActions} from '@react-navigation/native';
import BiPlus from '../../../asserts/Images/BiPlus.png';
import Feather from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  headerImage: {
    resizeMode: 'contain',
    aspectRatio: 1.5,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  userAvatar: {
    width: 56,
    height: 56,
    marginRight: 7,
  },
  userWelcomeText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    lineHeight: 12,
    letterSpacing: 0.02,
    color: 'rgb(255, 255, 255)',
  },
  userName: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Bold,
    fontSize: 22,
    lineHeight: 22,
    letterSpacing: 0.03,
    color: 'rgb(255, 255, 255)',
    marginTop: 5,
  },
  logText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.02,
    color: 'rgb(255, 255, 255)',
  },
  dashboardCard: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 107,
    backgroundColor: 'rgb(20, 51, 73)',
    borderRadius: 8,
  },
  dashboardCardPoliciesText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    textAlign: 'center',
    color: 'rgb(255, 255, 255)',
  },
  dashboardCardPoliciesCount: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 42,
    textAlign: 'center',
    color: 'rgb(255, 255, 255)',
    marginTop: 7,
  },
  dashboardCardDealsText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    textAlign: 'center',
    color: 'rgb(255, 255, 255)',
    // marginTop: 15,
    marginBottom: 15,
    height: 20,
  },
  dashboardCardAddPolicyText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    textAlign: 'center',
    color: 'rgb(255, 255, 255)',
    marginBottom: 15,
  },
  dashboardUpcomingPolicyExpWrapper: {
    backgroundColor: 'rgb(230, 232, 244)',
    paddingLeft: 9,
    paddingRight: 8,
    borderRadius: 10,
    marginHorizontal: 17,
    marginTop: 21,
    marginBottom: 10,
  },
  dashboardUpcomingPolicyExpText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 0.1,
    color: 'rgb(51, 51, 51)',
    marginTop: 10,
    textAlign: 'center',
  },
  dashboardUpcomingPolicyExpFilterItem: {
    justifyContent: 'center',
    backgroundColor: 'rgb(255, 255, 255)',
    height: 20,
    paddingHorizontal: 10,
    borderWidth: 0.5,
    borderColor: 'rgb(117, 63, 151)',
    borderRadius: 10,
    marginRight: 5,
  },
  dashboardUpcomingPolicyExpFilterItemText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    color: 'rgb(76, 56, 103)',
    // lineHeight: 12,
    letterSpacing: -0.02,
  },
  dashboardUpcomingPolicyExpFilterActiveItem: {
    justifyContent: 'center',
    backgroundColor: 'rgb(102, 102, 102)',
    height: 20,
    paddingHorizontal: 10,
    borderWidth: 0.5,
    borderColor: 'rgb(102, 102, 102)',
    borderRadius: 10,
    marginRight: 5,
  },
  dashboardUpcomingPolicyExpFilterActiveItemText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    color: 'rgb(255, 255, 255)',
    // lineHeight: 18,
    letterSpacing: -0.02,
  },
  dashboardUpcomingPoliciesList: {
    marginTop: 10,
    borderRadius: 7,
    overflow: 'hidden',
    marginBottom: 10,
  },
  dashboardInsurancesGridTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 0.1,
    color: 'rgb(51, 51, 51)',
    marginTop: 21,
    marginBottom: 16,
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
    // borderRadius: Platform.OS === 'ios' ? 8 : 2,
  },
  dashboardInsurancesGridItemImage: {
    height: 32,
    width: 32,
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
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
    // borderRadius: 8,
    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 5,
    marginTop: 20,
  },
  dashboardCYPIconView: {
    width: '40%',
    alignItems: 'flex-end',
  },
  dashboardCYPIconViewMonitor: {
    width: '40%',
    alignItems: 'flex-start',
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
    marginTop: 10,
  },
  miniPercentBackgroundView: {
    width: '70%',
    borderRadius: 20,
    height: 6,
    backgroundColor: 'rgb(229, 229, 229)',
  },
  miniFilledPercentColor: {
    width: '55%',
    height: '100%',
    borderRadius: 20,
  },
  miniFilledPercentText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    textAlign: 'left',
    lineHeight: 18,
    color: 'rgb(51, 51, 51)',
    marginTop: 8,
  },
});

const DashboardFilled = ({navigation, data}) => {
  const [expiryTab, setExpiryTab] = useState('today');
  const {title, firstName, lastName, emailId, dob, lastLoggedIn} = useSelector(
      state => state.userData);
  const {AllPolicyCount, today, _1week, _2week, _1month, _2month} = data;

  useEffect(() => {
    if (today.length < 1) {
      if (_1week.length > 0) {
        setExpiryTab('_1week');
      } else if (_2week.length > 0) {
        setExpiryTab('_2week');
      } else if (_1month.length > 0) {
        setExpiryTab('_1month');
      } else if (_2month.length > 0) {
        setExpiryTab('_2month');
      }
    }
  }, []);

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

  const redirectToSavePoliciesScreen = () => {
    navigation.navigate('SavedPolicies');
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

  const profileCompletionPercentage = getProfileCompletePercentage();

  const upcomingExpiresCount = [
    ...today,
    ..._1week,
    ..._2week,
    ..._1month,
    ..._2month,
  ].length;

  const buildExpiryActiveTabCards = () => {
    const parsedArray = data[expiryTab].length > 4 ?
        data[expiryTab].slice(0, 4) :
        data[expiryTab];
    return parsedArray.map(item => (
        <InsurancePolicyCard
            key={item.idAsString}
            data={item}
            size={'small'}
        />
    ));
  };

  const categoriesClicked = () => {
    const set = false;
    if (set) {
      navigation.navigate('Categories');
    } else {
      navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              {name: 'Categories'},
            ],
            // actions: [ CommonActions.navigate({ routeName: 'Categories'}) ]
            actions: navigation.navigate('Categories'),
          }),
      );
    }
  };

  const completeProfileClick = () => {
    navigation.navigate('YourPersonalDetails');
  };

  const digitalMonitorClicked = () => {
    navigation.navigate('DigitalMonitor');
  };

  const digitalWalletClicked = () => {
    navigation.navigate('YourWallet');
  };

  const dealsClicked = () => {
    // Alert.alert(
    //     'Deals',
    //     'This feature will be in soon time, keep looking for an update',
    //     [
    //       {
    //         text: 'Cancel',
    //         onPress: () => console.log('Cancel Pressed'),
    //         style: 'cancel',
    //       },
    //     ],
    //     {cancelable: false},
    // );
    navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {name: 'Deals'},
          ],
        }),
    );
  };
  /*
    const digitalWalletClicked = () => {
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
          {cancelable: false},
      );
    };
  */
  const parsedDate = lastLoggedIn === '' ?
      '' :
      moment(lastLoggedIn, `DD-MM-YYYY'T'HH:mm:ssZ`).
          format('DD.MMM.yyyy, HH:MM');

  return (
      <ScrollView
          contentContainerStyle={[
            globalStyles.flgr1,
            // {backgroundColor: 'rgb(242, 243, 250)'},
            globalStyles.containerColor]}>
        <StatusBar
            barStyle="light-content"
            backgroundColor="transparent"
            translucent={true}
        />
        <ImageBackground
            source={DashboardBackground}
            style={styles.headerImage}
        />
        <View style={{marginTop: -160}}>
          <View style={styles.userInfo}>
            <Image
                source={ProfileImage}
                style={styles.userAvatar}
            />
            <View>
              <Text style={styles.userWelcomeText}>Welcome back</Text>
              <Text
                  style={styles.userName}
                  numberOfLines={1}
                  ellipsizeMode="tail"
              >{getUserName()}</Text>
              {
                parsedDate !== '' && (
                    <View>
                      <Text style={styles.logText}>Last
                        logged: {parsedDate}</Text>
                    </View>
                )
              }
            </View>
          </View>
          <View style={[globalStyles.fdr, {marginHorizontal: 16}]}>
            <LinearGradient
                start={{x: 1, y: 1}}
                end={{x: 1, y: 0}}
                colors={[
                  'rgb(9, 51, 82)',
                  'rgb(104, 58, 111)',
                ]}
                style={styles.dashboardCard}
            >
              <Pressable onPress={redirectToSavePoliciesScreen}>
                <Text style={styles.dashboardCardPoliciesText}>Your
                  policies</Text>
                <Text
                    style={styles.dashboardCardPoliciesCount}>{AllPolicyCount[0]}</Text>
              </Pressable>
            </LinearGradient>
            <LinearGradient
                start={{x: 1, y: 1}}
                end={{x: 1, y: 0}}
                colors={[
                  'rgb(9, 51, 82)',
                  'rgb(104, 58, 111)',
                ]}
                style={[
                  styles.dashboardCard, globalStyles.mh10,
                ]}
            >
              <Pressable onPress={dealsClicked}>
                <Text style={styles.dashboardCardDealsText}>Deals</Text>
                <Image source={DealsIcon} style={{width: 36, height: 36}}/>
              </Pressable>
            </LinearGradient>
            <LinearGradient
                start={{x: 1, y: 1}}
                end={{x: 1, y: 0}}
                colors={[
                  'rgb(9, 51, 82)',
                  'rgb(104, 58, 111)',
                ]}
                style={[
                  styles.dashboardCard,
                ]}
            >
              <Pressable style={globalStyles.aic} onPress={categoriesClicked}>
                <Text style={styles.dashboardCardAddPolicyText}>Add
                  policy</Text>
                {/* <Ionicons
                    name='ios-add-circle-outline'
                    size={36}
                    style={globalStyles.whiteText}
                /> */}
                <Image source={BiPlus} style={{width: 36, height: 36}}/>
              </Pressable>
            </LinearGradient>
          </View>
          {
            upcomingExpiresCount > 0 && (
                <View style={styles.dashboardUpcomingPolicyExpWrapper}>
                  <Text style={styles.dashboardUpcomingPolicyExpText}>Your
                    Upcoming Policies expires ({upcomingExpiresCount})</Text>
                  <ScrollView
                      contentContainerStyle={globalStyles.mt15}
                      horizontal
                      showsVerticalScrollIndicator={false}
                      showsHorizontalScrollIndicator={false}
                  >
                    {
                      today.length > 0 && (
                          <Pressable
                              style={expiryTab === 'today' ?
                                  styles.dashboardUpcomingPolicyExpFilterActiveItem :
                                  styles.dashboardUpcomingPolicyExpFilterItem}
                              onPress={() => setExpiryTab('today')}
                          >
                            <Text
                                style={expiryTab === 'today' ?
                                    styles.dashboardUpcomingPolicyExpFilterActiveItemText :
                                    styles.dashboardUpcomingPolicyExpFilterItemText}
                            >Today</Text>
                          </Pressable>
                      )
                    }
                    {
                      _1week.length > 0 && (
                          <Pressable
                              style={expiryTab === '_1week' ?
                                  styles.dashboardUpcomingPolicyExpFilterActiveItem :
                                  styles.dashboardUpcomingPolicyExpFilterItem}
                              onPress={() => setExpiryTab('_1week')}
                          >
                            <Text
                                style={expiryTab === '_1week' ?
                                    styles.dashboardUpcomingPolicyExpFilterActiveItemText :
                                    styles.dashboardUpcomingPolicyExpFilterItemText}
                            >in 1 week</Text>
                          </Pressable>
                      )
                    }
                    {
                      _2week.length > 0 && (
                          <Pressable
                              style={expiryTab === '_2week' ?
                                  styles.dashboardUpcomingPolicyExpFilterActiveItem :
                                  styles.dashboardUpcomingPolicyExpFilterItem}
                              onPress={() => setExpiryTab('_2week')}
                          >
                            <Text
                                style={expiryTab === '_2week' ?
                                    styles.dashboardUpcomingPolicyExpFilterActiveItemText :
                                    styles.dashboardUpcomingPolicyExpFilterItemText}
                            >in
                              2 weeks</Text>
                          </Pressable>
                      )
                    }
                    {
                      _1month.length > 0 && (
                          <Pressable
                              style={expiryTab === '_1month' ?
                                  styles.dashboardUpcomingPolicyExpFilterActiveItem :
                                  styles.dashboardUpcomingPolicyExpFilterItem}
                              onPress={() => setExpiryTab('_1month')}
                          >
                            <Text
                                style={expiryTab === '_1month' ?
                                    styles.dashboardUpcomingPolicyExpFilterActiveItemText :
                                    styles.dashboardUpcomingPolicyExpFilterItemText}
                            >in 1 month</Text>
                          </Pressable>
                      )
                    }
                    {
                      _2month.length > 0 && (
                          <Pressable
                              style={expiryTab === '_2month' ?
                                  styles.dashboardUpcomingPolicyExpFilterActiveItem :
                                  styles.dashboardUpcomingPolicyExpFilterItem}
                              onPress={() => setExpiryTab('_2month')}
                          >
                            <Text
                                style={expiryTab === '_2month' ?
                                    styles.dashboardUpcomingPolicyExpFilterActiveItemText :
                                    styles.dashboardUpcomingPolicyExpFilterItemText}
                            >in 2 months</Text>
                          </Pressable>
                      )
                    }
                  </ScrollView>
                  <View style={styles.dashboardUpcomingPoliciesList}>
                    {buildExpiryActiveTabCards()}
                  </View>
                </View>
            )
          }
          <View style={{backgroundColor: 'white'}}>
            <View style={{marginHorizontal: 16}}>
              <Text style={styles.dashboardInsurancesGridTitle}>Record your
                existing
                insurance policies</Text>
              <View style={styles.dashboardInsurancesGrid}>
                {
                  [1, 2, 3, 4].map((item, index) => {
                    const {
                      text,
                      color,
                      topColor,
                      bottomColor,
                      icon,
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
                                  {color: color},
                                ]}
                            >{text}</Text>
                          </View>
                        </Pressable>
                    );
                  })
                }
              </View>
            </View>
          </View>
          <View style={{
            marginVertical: 30,
            marginHorizontal: 16,
            borderRadius: 8,
          }}>
            <View style={{backgroundColor: 'white', borderRadius: 8}}>
              {
                profileCompletionPercentage !== 100 && (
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
                            Your
                            Profile</Text>
                          <Text style={styles.dashboardCYPRightSubHeading}>To
                            get the best app experience, complete your
                            profile.</Text>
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
        </View>
      </ScrollView>
  );
};

export {DashboardFilled};
