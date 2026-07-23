import {StyleSheet} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

export const styles = StyleSheet.create({
  // sp - saved policies
  sp: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  spHeader: {
    backgroundColor: 'rgb(239, 239, 239)',
  },
  spHeaderItem: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    marginVertical: 10,
    marginLeft: 10,
  },
  spHeaderItemText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: -0.02,
    color: 'rgb(102, 102, 102)',
  },
  spHeaderActiveItem: {
    backgroundColor: '#ffffff',
    paddingVertical: 7,
    paddingHorizontal: 14,
    marginVertical: 10,
    marginLeft: 10,
    borderRadius: 4,
    elevation: 3,
  },
  spHeaderActiveItemText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: -0.02,
    color: 'rgb(1, 154, 232)',
  },
  spContent: {
    flex: 1,
    alignItems: 'center',
    padding: 18,
  },
  spContentHeader: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 0.1,
    color: '#000000',
    textAlign: 'center',
    marginBottom: 15,
  },
  spContentFilterSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
  },
  spContentFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: 'rgb(1, 154, 232)',
    borderRadius: 4,
  },
  spContentFilterText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 12,
    lineHeight: 16,
    color: 'rgb(1, 154, 232)',
    marginLeft: 5,
  },
});
