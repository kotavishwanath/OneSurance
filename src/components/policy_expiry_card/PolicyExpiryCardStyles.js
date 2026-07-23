import {StyleSheet} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

export const smallCardStyles = StyleSheet.create({
  policyExpiryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginVertical: 1,
    backgroundColor: '#ffffff',
  },
  policyExpiryCardContent: {
    flex: 1,
    flexDirection: 'column',
    marginLeft: 15,
    marginRight: 10,
  },
  policyExpiryCardContentHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 14,
    lineHeight: 18,
    color: 'rgb(51, 51, 51)',
  },
  policyExpiryCardContentSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: -0.18,
    color: 'rgb(102, 102, 102)',
    marginBottom: 7,
  },
  policyExpiryCardSubCategoryIconWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 58,
    width: 58,
    borderRadius: 8,
  },
  policyExpiryCardContentCautionTextWrapper: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    backgroundColor: 'rgb(245, 246, 251)',
    alignItems: 'center',
    paddingVertical: 2,
    paddingHorizontal: 4,
    borderRadius: 3,
  },
  policyExpiryCardSubCategoryIcon: {
    height: 32,
    width: 32,
  },
  policyExpiryCardContentCautionText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    color: 'rgb(226, 51, 51)',
    marginLeft: 5,
  },
});
