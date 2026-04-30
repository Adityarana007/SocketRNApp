import { StyleSheet } from 'react-native';
import fonts from '../../assets/fonts';
import colors from '../../styles/colors';
import { moderateScale, moderateScaleVertical, textScale } from '../../styles/responsiveSize';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c1c1c',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  upperContainer: {
    flex: 0.3,
    marginBottom: 100,
  },
  logoContainer: {
    alignItems: 'center',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.whiteOpacity50,
  },

  logo: {
    width: moderateScale(100),
    height: moderateScale(100),
    marginBottom: 10,
  },

  title: {
    color: '#fff',
    fontSize: textScale(34),
    fontFamily: fonts.EXTRA_BOLD,
  },

  green: {
    color: colors.green,
  },

  subtitle: {
    color: '#aaa',
    fontSize: textScale(12),
  },

  terms: {
    color: '#aaa',
    fontSize: textScale(12),
    textAlign: 'center',
    marginBottom: 20,
  },

  link: {
    color: colors.linkBlue,
    fontSize: textScale(12),
    top: moderateScaleVertical(2)
  },

  phoneBtn: {
    backgroundColor: colors.btnRed,
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },

  phoneText: {
    color: '#fff',
    fontWeight: '600',
  },

  or: {
    color: '#aaa',
    marginBottom: 15,
  },

  socialBtn: {
    backgroundColor: '#f2f2f2',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'center',
  },

  socialText: {
    color: '#000',
    fontWeight: '500',
  },

  footer: {
    color: '#aaa',
    marginTop: 20,
    fontSize: textScale(12)
  },
  signinlogo: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginRight: 10,
  },
});
