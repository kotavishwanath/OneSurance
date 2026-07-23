import React, {Fragment, useEffect, useReducer} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';
import {ECharts} from 'react-native-echarts-wrapper';
import * as Animatable from 'react-native-animatable';
import Accordion from 'react-native-collapsible/Accordion';
import LinearGradient from 'react-native-linear-gradient';
import axiosInstance from '../../helpers/axiosInstance';
import {
  capitalize,
  GLOBAL_FONT_FAMILY,
  POLICIES_COLOR_SCHEMA,
} from '../../helpers/utils';
import Icon from 'react-native-vector-icons/Feather';
import {globalStyles} from '../../helpers/globalStyles';
import SpinnerImg from '../../../asserts/Images/Loader.gif';

const initialState = {
  loading: true,
  digitalMonitorAggregationData: {
    totalEntriesFound: 0,
    totalAmountSpend: 0,
  },
  activeSections: [],
  digitalMonitorAccordionData: [],
  digitalMonitorList: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'update_loading_status':
      return {
        ...state,
        loading: action.payload,
      };
    case 'update_digital_monitor_accordion_active_sections':
      return {
        ...state,
        activeSections: action.payload,
      };
    case 'update_digital_monitor_accordion_data':
      return {
        ...state,
        digitalMonitorAccordionData: action.payload,
      };
    case 'update_digital_monitor_list':
      return {
        ...state,
        digitalMonitorList: action.payload,
      };
    case 'update_digital_monitor_data':
      return {
        ...state,
        digitalMonitorAggregationData: action.payload.digitalMonitorAggregationData,
        digitalMonitorAccordionData: action.payload.digitalMonitorAccordionData,
        digitalMonitorList: action.payload.digitalMonitorList,
        loading: false,
      };
    default:
      return state;
  }
};

const DigitalMonitor = ({navigation}) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const {customerId} = useSelector(state => state.userData);
  const {
    loading,
    digitalMonitorAggregationData,
    digitalMonitorList,
    digitalMonitorAccordionData,
    activeSections,
  } = state;

  useEffect(() => {
    return navigation.addListener('focus', () => {
      getDigitalMonitorData();
    });
  }, []);

  const getDigitalMonitorData = () => {
    axiosInstance(
        `/products/${customerId}/transactions/spending/action/segregate?id=${customerId}`).
        then(response => {
          if (response.status === 200) {
            const resData = response.data;
            let tempDigitalMonitorAccordionData = [];
            let tempDigitalMonitorList = [];

            [
              'Motor',
              'Health',
              'Property',
              'Business',
              'Finances',
              'Utilities',
            ].forEach(item => {
              switch (item) {
                case 'Motor':
                  if (resData.hasOwnProperty(item)) {
                    const {totalAmountPaid} = resData[item];
                    tempDigitalMonitorAccordionData.push(resData[item]);
                    tempDigitalMonitorList.push({
                      name: capitalize(item),
                      value: totalAmountPaid ?
                          isNaN(Number(totalAmountPaid)) ?
                              0 :
                              Number(totalAmountPaid) :
                          0,
                      itemStyle: {
                        color: POLICIES_COLOR_SCHEMA['0'].graphColor,
                      },
                    });
                  }
                  break;
                case 'Health':
                  if (resData.hasOwnProperty(item)) {
                    const {totalAmountPaid} = resData[item];
                    tempDigitalMonitorAccordionData.push(resData[item]);
                    tempDigitalMonitorList.push({
                      name: capitalize(item),
                      value: totalAmountPaid ?
                          isNaN(Number(totalAmountPaid)) ?
                              0 :
                              Number(totalAmountPaid) :
                          0,
                      itemStyle: {
                        color: POLICIES_COLOR_SCHEMA['2'].graphColor,
                      },
                    });
                  }
                  break;
                case 'Property':
                  if (resData.hasOwnProperty(item)) {
                    const {totalAmountPaid} = resData[item];
                    tempDigitalMonitorAccordionData.push(resData[item]);
                    tempDigitalMonitorList.push({
                      name: capitalize(item),
                      value: totalAmountPaid ?
                          isNaN(Number(totalAmountPaid)) ?
                              0 :
                              Number(totalAmountPaid) :
                          0,
                      itemStyle: {
                        color: POLICIES_COLOR_SCHEMA['1'].graphColor,
                      },
                    });
                  }
                  break;
                case 'Utilities':
                  if (resData.hasOwnProperty(item)) {
                    const {totalAmountPaid} = resData[item];
                    tempDigitalMonitorAccordionData.push(resData[item]);
                    tempDigitalMonitorList.push({
                      name: capitalize(item),
                      value: totalAmountPaid ?
                          isNaN(Number(totalAmountPaid)) ?
                              0 :
                              Number(totalAmountPaid) :
                          0,
                      itemStyle: {
                        color: POLICIES_COLOR_SCHEMA['3'].graphColor,
                      },
                    });
                  }
                  break;
                default:
                  break;
              }
            });
            console.log(tempDigitalMonitorAccordionData);
            console.log(tempDigitalMonitorList);
            dispatch({
              type: 'update_digital_monitor_data',
              payload: {
                digitalMonitorAggregationData: {
                  totalEntriesFound: resData.totalEntriesFound,
                  totalAmountSpend: resData.totalAmountSpend,
                },
                digitalMonitorAccordionData: tempDigitalMonitorAccordionData,
                digitalMonitorList: tempDigitalMonitorList,
              },
            });
          }
        }).
        catch(errors => console.log(errors.response));
  };

  const setSections = sections => {
    dispatch({
      type: 'update_digital_monitor_accordion_active_sections',
      payload: sections.includes(undefined) ? [] : sections,
    });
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
      default:
        return '0';
    }
  };

  const renderHeader = (section, _, isActive) => {
    const {name, percentage, totalAmountPaid, totalEntries} = section;
    const parsedPercentage = percentage ?
        isNaN(Number(percentage)) ? 0 : Number(percentage) :
        0;

    return (
        <Animatable.View
            duration={400}
            style={[
              styles.headerContent,
              {
                borderLeftColor: POLICIES_COLOR_SCHEMA[getCategoryIndex(
                    name)].graphColor,
              },
              isActive ? {
                backgroundColor: POLICIES_COLOR_SCHEMA[getCategoryIndex(
                    name)].bgColor,
              } : {backgroundColor: '#ffffff'},
            ]}
            transition="backgroundColor"
        >
          <View style={{width: '55%'}}>
            <Text style={styles.headerText}>{name}</Text>
            <Text
                style={styles.headerSubTitleText}>{totalEntries} policies</Text>
          </View>
          <View style={{width: '35%'}}>
            <Text style={styles.headerAmountText}>£{totalAmountPaid}</Text>
            <Text style={styles.headerPercentText}>{parsedPercentage}%</Text>
          </View>
          <View style={{width: '10%'}}>
            {
              isActive ? (
                  <Icon
                      name="chevron-down"
                      size={28}
                      color="rgb(1, 154, 232)"
                  />
              ) : (
                  <Icon
                      name="chevron-up"
                      size={28}
                      color="rgb(1, 154, 232)"
                  />
              )
            }
          </View>
        </Animatable.View>
    );
  };

  const renderContent = (section, _, isActive) => {
    const getHeaderStyles = () => {
      const {graphColor, bgColor} = POLICIES_COLOR_SCHEMA[getCategoryIndex(
          section.name)];
      return {
        backgroundColor: bgColor,
        borderLeftColor: graphColor,
      };
    };

    return (
        <Animatable.View
            duration={400}
            style={[getHeaderStyles(), styles.headerSubContent]}
            transition="backgroundColor"
        >
          {
            section.data.map((item, index) => {
              const {productType, annualAmountPaid, noOfEntries} = item;
              return (
                  <Fragment key={index}>
                    <View style={[globalStyles.fdr, globalStyles.p16]}>
                      <View style={{width: '55%'}}>
                        <Text style={styles.policyTitle}>{productType}</Text>
                        <Text
                            style={styles.policyDetail}>{noOfEntries} policies</Text>
                      </View>
                      <View style={[globalStyles.fl1, globalStyles.mt2]}>
                        <Text
                            style={styles.policyTitle}>£{annualAmountPaid}</Text>
                      </View>
                    </View>
                    <View
                        style={{
                          height: 0.5,
                          backgroundColor: 'gray',
                          width: '100%',
                        }}
                    />
                  </Fragment>
              );
            })
          }
        </Animatable.View>
    );
  };

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b} : {c} ({d}%)',
    },
    series: [
      {
        name: 'Digital Monitor',
        type: 'pie',
        radius: '75%',
        center: ['50%', '50%'],
        data: digitalMonitorList,
        itemStyle: {
          borderWidth: 3,
          borderColor: '#ffffff',
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };

  const additionalCode = `
    chart.on('click', function(param) {
        var obj = {
          type: 'event_clicked',
          data: param.data
        };
        
        sendData(JSON.stringify(obj));
    });
  `;

  const onData = param => {
    const {data: {name}} = JSON.parse(param);
    switch (name) {
      case 'Motor':
        setSections([0]);
        break;
      case 'Health':
        setSections([1]);
        break;
      case 'Property':
        setSections([2]);
        break;
      case 'Business':
        setSections([3]);
        break;
      case 'Finances':
        setSections([4]);
        break;
      case 'Utilities':
        setSections([3]);
        break;
      default:
        break;
    }
  };

  if (loading) {
    return (
        <View style={[globalStyles.fl1, globalStyles.aic, globalStyles.jcc]}>
          {/* <ActivityIndicator size="large" color="red"/> */}
          <Image source={SpinnerImg} style={{width: 100, height: 100}}/>
        </View>
    );
  }

  return (
      <ScrollView style={globalStyles.containerColor}>
        <View style={styles.containerView}>
          <Text style={styles.titleText}>See how much you are spending?</Text>
          <View style={styles.highlightsScrollView}>
            <ScrollView
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                style={{paddingHorizontal: 14}}
            >
              <LinearGradient
                  style={styles.highlightTileView}
                  colors={['rgb(250, 250, 250)', 'rgb(233, 233, 233)']}
                  // useAngle={true}
                  // angle={45}
                  // angleCenter={{x: 1, y: 1}}
              >
                <Text style={styles.spendingText}>You spend (per annum)</Text>
                <Text
                    style={styles.spendingAmountText}>£{digitalMonitorAggregationData.totalAmountSpend}</Text>
              </LinearGradient>
              <LinearGradient
                  style={styles.highlightTileView}
                  colors={['rgb(250, 250, 250)', 'rgb(233, 233, 233)']}
              >
                <Text style={styles.spendingText}>Number of insurance
                  policies</Text>
                <Text
                    style={styles.spendingAmountText}>{digitalMonitorAggregationData.totalEntriesFound}</Text>
              </LinearGradient>
            </ScrollView>
          </View>
          <View style={{flex: 1, width: '100%', height: 250}}>
            <ECharts
                option={option}
                additionalCode={additionalCode}
                onData={onData}
            />
          </View>
          <Accordion
              activeSections={activeSections}
              sections={digitalMonitorAccordionData}
              touchableComponent={Pressable}
              expandMultiple={false}
              renderHeader={renderHeader}
              renderContent={renderContent}
              duration={400}
              onChange={setSections}
          />
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  containerView: {
    margin: 18,
    backgroundColor: '#ffffff',
    borderRadius: 10,
  },
  titleText: {
    color: 'rgb(51, 51, 51)',
    marginHorizontal: 45,
    marginTop: 23,
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Bold,
    fontSize: 26,
    textAlign: 'center',
    lineHeight: 30,
    letterSpacing: -0.39,
  },
  highlightsScrollView: {
    // paddingHorizontal: 14,
    marginTop: 26,
    marginBottom: 20,
  },
  highlightTileView: {
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
  },
  spendingText: {
    marginTop: 13,
    // marginHorizontal: 20,
    textAlign: 'center',
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 13,
    color: 'rgb(51, 51, 51)',
    lineHeight: 17,
    letterSpacing: -0.2,
    width: '70%',
  },
  spendingAmountText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 30,
    color: 'rgb(51, 51, 51)',
    lineHeight: 50,
    letterSpacing: -0.45,
    marginTop: 3,
    marginHorizontal: 18,
    textAlign: 'center',
  },
  headerContent: {
    flexDirection: 'row',
    borderLeftWidth: 10,
    padding: 16,
    borderTopColor: 'rgb(204, 204, 204)',
    borderTopWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 15,
    letterSpacing: -0.23,
    color: 'rgb(51, 51, 51)',
  },
  headerSubTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: -0.18,
    color: 'rgb(51, 51, 51)',
    marginTop: 4,
  },
  headerAmountText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 18,
    lineHeight: 28,
    letterSpacing: -0.3,
    color: 'rgb(102, 102, 102)',
  },
  headerPercentText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 10,
    lineHeight: 16,
    letterSpacing: -0.3,
    color: 'rgb(102, 102, 102)',
  },
  headerSubContent: {
    borderLeftWidth: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {},
  policyTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    lineHeight: 15,
    letterSpacing: -0.18,
    color: 'rgb(51, 51, 51)',
  },
  policyDetail: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 10,
    lineHeight: 15,
    letterSpacing: -0.15,
    color: 'rgb(102, 102, 102)',
  },
});

export {DigitalMonitor};
