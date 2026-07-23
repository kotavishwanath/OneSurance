import {Dimensions, StyleSheet} from 'react-native';
import {GLOBAL_FONT_FAMILY} from './utils';

const {width} = Dimensions.get('window');
const deviceWidth = width;

export const globalStyles = StyleSheet.create({
  containerColor: {
    backgroundColor: 'rgb(245, 246, 251)',
  },
  textCenter: {
    textAlign: 'center',
  },
  textLeft: {
    textAlign: 'left',
  },
  textRight: {
    textAlign: 'right',
  },
  alignCenter: {
    alignItems: 'center',
  },
  asc: {
    alignSelf: 'center',
  },
  h0: {
    fontSize: 24,
  },
  h1: {
    fontSize: 22,
  },
  h2: {
    fontSize: 20,
  },
  h3: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 18,
    lineHeight: 18,
    letterSpacing: -0.21,
  },
  h4: {
    fontSize: 16,
  },
  h5: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: -0.21,
  },
  h6: {
    fontSize: 12,
  },
  navigationHeaderIcon: {
    // fontSize: 27,
    color: '#525a63',
  },
  logo: {
    height: 20,
    width: 120,
  },
  navigationHeaderIconImage: {
    width: 26,
    height: 26,
  },
  navigationHeaderText: {
    fontSize: 14,
    color: '#525a63',
    marginRight: 5,
  },
  iconSize: {
    fontSize: 26,
  },
  bold: {
    fontWeight: 'bold',
  },
  lessBold: {
    color: '#303030',
    fontWeight: '600',
  },
  light: {
    fontWeight: '100',
  },
  textUnderline: {
    textDecorationLine: 'underline',
  },
  displayNone: {
    display: 'none',
  },
  fl1: {
    flex: 1,
  },
  flgr1: {
    flexGrow: 1,
  },
  jcc: {
    justifyContent: 'center',
  },
  jcfs: {
    justifyContent: 'flex-start',
  },
  jcfe: {
    justifyContent: 'flex-end',
  },
  jcsa: {
    justifyContent: 'space-around',
  },
  jcsb: {
    justifyContent: 'space-between',
  },
  jcse: {
    justifyContent: 'space-evenly',
  },
  aife: {
    alignItems: 'flex-end',
  },
  aic: {
    alignItems: 'center',
  },
  frjcac: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
  },
  f1jcai: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  frsb: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  fdr: {
    flexDirection: 'row',
  },
  fdc: {
    flexDirection: 'column',
  },
  frjse: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  grayBC: {
    backgroundColor: '#F3F4F5',
  },
  whiteBC: {
    backgroundColor: '#ffffff',
  },
  blueBC: {
    backgroundColor: '#0D2FA1',
  },
  darkBlueBC: {
    backgroundColor: '#252c49',
  },
  transparentBG: {
    backgroundColor: 'transparent',
  },
  m0: {
    margin: 0,
  },
  m5: {
    margin: 5,
  },
  m10: {
    margin: 10,
  },
  m15: {
    margin: 15,
  },
  m20: {
    margin: 20,
  },
  mt1: {
    marginTop: 1,
  },
  mt2: {
    marginTop: 2,
  },
  mt3: {
    marginTop: 3,
  },
  mt4: {
    marginTop: 4,
  },
  mt5: {
    marginTop: 5,
  },
  mt8: {
    marginTop: 8,
  },
  mt10: {
    marginTop: 10,
  },
  mt14: {
    marginTop: 14,
  },
  mt15: {
    marginTop: 15,
  },
  mt18: {
    marginTop: 18,
  },
  mt20: {
    marginTop: 20,
  },
  mt25: {
    marginTop: 25,
  },
  mt26: {
    marginTop: 26,
  },
  mt28: {
    marginTop: 28,
  },
  mt30: {
    marginTop: 30,
  },
  mt40: {
    marginTop: 40,
  },
  mb5: {
    marginBottom: 5,
  },
  mb10: {
    marginBottom: 10,
  },
  mb15: {
    marginBottom: 15,
  },
  mb20: {
    marginBottom: 20,
  },
  mb30: {
    marginBottom: 30,
  },
  mb38: {
    marginBottom: 38,
  },
  mb50: {
    marginBottom: 50,
  },
  mb60: {
    marginBottom: 60,
  },
  ml5: {
    marginLeft: 5,
  },
  ml8: {
    marginLeft: 8,
  },
  ml10: {
    marginLeft: 10,
  },
  ml15: {
    marginLeft: 15,
  },
  ml20: {
    marginLeft: 20,
  },
  ml30: {
    marginLeft: 30,
  },
  mr5: {
    marginRight: 5,
  },
  mr9: {
    marginRight: 9,
  },
  mr10: {
    marginRight: 10,
  },
  mr13: {
    marginRight: 13,
  },
  mr15: {
    marginRight: 15,
  },
  mr20: {
    marginRight: 20,
  },
  mr30: {
    marginRight: 30,
  },
  mh5: {
    marginHorizontal: 5,
  },
  mh10: {
    marginHorizontal: 10,
  },
  mh15: {
    marginHorizontal: 15,
  },
  mh20: {
    marginHorizontal: 20,
  },
  mv5: {
    marginVertical: 5,
  },
  mv10: {
    marginVertical: 10,
  },
  mv15: {
    marginVertical: 15,
  },
  mv20: {
    marginVertical: 20,
  },
  mv28: {
    marginVertical: 28,
  },
  p0: {
    padding: 0,
  },
  p5: {
    padding: 5,
  },
  p10: {
    padding: 10,
  },
  p15: {
    padding: 15,
  },
  p16: {
    padding: 16,
  },
  p18: {
    padding: 18,
  },
  p20: {
    padding: 20,
  },
  pt3: {
    paddingTop: 3,
  },
  pt5: {
    paddingTop: 5,
  },
  pt10: {
    paddingTop: 10,
  },
  pt15: {
    paddingTop: 15,
  },
  pt20: {
    paddingTop: 20,
  },
  pb5: {
    paddingBottom: 5,
  },
  pb10: {
    paddingBottom: 10,
  },
  pb15: {
    paddingBottom: 15,
  },
  pb20: {
    paddingBottom: 20,
  },
  pl5: {
    paddingLeft: 5,
  },
  pl10: {
    paddingLeft: 10,
  },
  pl15: {
    paddingLeft: 15,
  },
  pl20: {
    paddingLeft: 20,
  },
  pr5: {
    paddingRight: 5,
  },
  pr10: {
    paddingRight: 10,
  },
  pr15: {
    paddingRight: 15,
  },
  pr20: {
    paddingRight: 20,
  },
  ph5: {
    paddingHorizontal: 5,
  },
  ph10: {
    paddingHorizontal: 10,
  },
  ph15: {
    paddingHorizontal: 15,
  },
  ph20: {
    paddingHorizontal: 20,
  },
  pv5: {
    paddingVertical: 5,
  },
  pv10: {
    paddingVertical: 10,
  },
  pv15: {
    paddingVertical: 15,
  },
  pv20: {
    paddingVertical: 20,
  },
  pv25: {
    paddingVertical: 25,
  },
  pv50: {
    paddingVertical: 50,
  },
  br5: {
    borderRadius: 5,
  },
  br6: {
    borderRadius: 6,
  },
  br10: {
    borderRadius: 10,
  },
  br15: {
    borderRadius: 15,
  },
  br20: {
    borderRadius: 20,
  },
  fluidWidth: {
    width: '100%',
  },
  fluidHeight: {
    height: '100%',
  },
  fluidWH: {
    width: '100%',
    height: '100%',
  },
  w99: {
    width: 0.99 * deviceWidth,
  },
  w98: {
    width: 0.98 * deviceWidth,
  },
  w97: {
    width: 0.97 * deviceWidth,
  },
  w96: {
    width: 0.96 * deviceWidth,
  },
  w95: {
    width: 0.95 * deviceWidth,
  },
  w94: {
    width: 0.94 * deviceWidth,
  },
  w93: {
    width: 0.93 * deviceWidth,
  },
  w92: {
    width: 0.92 * deviceWidth,
  },
  w91: {
    width: 0.91 * deviceWidth,
  },
  w90: {
    width: 0.9 * deviceWidth,
  },
  w88: {
    width: 0.88 * deviceWidth,
  },
  w87: {
    width: 0.87 * deviceWidth,
  },
  w86: {
    width: 0.86 * deviceWidth,
  },
  w85: {
    width: 0.85 * deviceWidth,
  },
  w80: {
    width: 0.8 * deviceWidth,
  },
  w75: {
    width: deviceWidth - 94,
  },
  w74: {
    width: 0.74 * deviceWidth,
  },
  w73: {
    width: 0.73 * deviceWidth,
  },
  w72: {
    width: 0.72 * deviceWidth,
  },
  w71: {
    width: 0.71 * deviceWidth,
  },
  w70: {
    width: 0.7 * deviceWidth,
  },
  hr: {
    width: '100%',
    borderBottomColor: 'gray',
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginVertical: 10,
  },
  whiteText: {
    color: '#ffffff',
  },
  blueText: {
    color: '#0D2FA1',
  },
  greenText: {
    color: 'green',
  },
  strike: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
  },
  opacity03: {
    opacity: 0.3,
  },
  opacity05: {
    opacity: 0.5,
  },
  opacity07: {
    opacity: 0.7,
  },
  mcCard: {
    backgroundColor: '#ffffff',
    // borderWidth: 1,
    // borderColor: '#ebebeb',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginVertical: 5,
    borderRadius: 10,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#d8d8d8',
    paddingHorizontal: 5,
    marginHorizontal: 5,
    marginBottom: 5,
  },
  fic: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginVertical: 20,
  },
  ficInner: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: 5,
  },
  ficIcon: {
    width: 40,
    height: 40,
  },
  ficText: {
    fontSize: 14,
    marginTop: 5,
  },
  h60: {
    height: 60,
  },
  ndAlertSection: {
    width: 190,
    height: 35,
    position: 'absolute',
    zIndex: 9,
    backgroundColor: '#ffffff',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  ndTestsAlertSection: {
    width: 190,
    height: 35,
    position: 'absolute',
    zIndex: 9,
    backgroundColor: '#ffffff',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  ndTestsAlertSectionInner: {
    width: 190,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    // flex: 1,
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  carouselDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#000000',
  },
  floatingActivityIndicator: {
    width: 35,
    height: 35,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 5,
    zIndex: 9,
    backgroundColor: '#0D2FA1',
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: 80,
  },
  optionSelPercentageSection: {
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
