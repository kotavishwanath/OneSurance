import React, {useState} from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  View,
  Linking
} from 'react-native';
import {WebView} from 'react-native-webview';
import {Button} from '../../components';
import {globalStyles} from '../../helpers/globalStyles';
import styles from './AgreeTermsStyles';
import lockIcon from '../../../asserts/Images/icons/Lock/iOS-Lock-Icon.png';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/Feather';
import secureIcon
  from '../../../asserts/Images/icons/Secure/iOS-Secure-Icon.png';
import LinearGradient from 'react-native-linear-gradient';

const AgreeTerms = ({navigation}) => {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const goToMobileNumberScreen = () => {
    navigation.navigate('MobileNumber');
  };

  const privacyPolicyClicked = () => {
    Linking.openURL('https://onesurance.co.uk/privacy-policy');
  };

  return (
      <SafeAreaView style={[styles.atsView, globalStyles.containerColor]}>
        <StatusBar
            backgroundColor="transparent"
            barStyle="light-content"
            translucent={true}
        />
{/* https://onesurance.co.uk/privacy-policy */}
{/* https://onesurance.co.uk/terms-and-conditions */}
{/* https://onesurance.co.uk/contact-us */}
        <WebView
          source={{
            uri: 'https://onesurance.co.uk/terms-and-conditions'
          }}
          style={{ marginTop: 20 }}
        /> 
        <Pressable style={[globalStyles.mt30, globalStyles.ml20]} onPress={privacyPolicyClicked}>
            <Text style={styles.atsViewTopLinkText}>Read our privacy
              policy</Text>
          </Pressable>   
        <Button
              text="Agree and continue"
              buttonStyle={[globalStyles.mt20, globalStyles.mh20]}
              onPress={goToMobileNumberScreen}
        />
        {/* <ScrollView contentContainerStyle={styles.atsViewTop}>
          <View style={styles.atsViewTopHeader}>
            <Image source={lockIcon} style={styles.atsViewTopHeaderImage}/>
            <Text style={styles.atsViewTopHeaderText}>Your data is safe with
              us</Text>
          </View>
          <Text style={styles.atsViewTopContentText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam
            dignissim tristique libero vitae commodo. Duis rutrum pretium mi, in
            viverra nulla elementum vitae. Pellentesque convallis sem nec enim
            viverra, et bibendum augue dignissim.
          </Text>
          <Text style={styles.atsViewTopContentText}>
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
            posuere cubilia curae; Ut ultricies egestas ultrices. Fusce turpis
            mi, pellentesque eget dui sed, convallis dignissim odio.
            Pellentesque volutpat, odio nec viverra viverra, magna lacus
            molestie metus, et scelerisque enim est a mauris. Proin at lectus
            sodales, iaculis leo id, suscipit sem.
          </Text>


          <View style={styles.atsViewBottomHeader}>
            <Image source={secureIcon} style={styles.atsViewBottomHeaderImage}/>
            <Text style={styles.atsViewTopHeaderText}>How we secure your
              data?</Text>
          </View>

          <Text style={styles.atsViewTopContentText}>
            Ipsum primis in faucibus orci luctus et ultrices posuere cubilia
            curae; Ut ultricies egestas ultrices. Fusce turpis mi, pellentesque
            eget dui sed, convallis dignissim odio.
          </Text>

          <View style={styles.atsBulletsView}>
            <View style={globalStyles.fdr}>
              <View style={styles.atsBullet}/>
              <Text style={styles.atsBulletViewContentText}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Text>
            </View>
            <View style={[globalStyles.fdr, globalStyles.mt14]}>
              <View style={styles.atsBullet}/>
              <Text style={styles.atsBulletViewContentText}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Text>
            </View>
            <View style={[globalStyles.fdr, globalStyles.mt14]}>
              <View style={styles.atsBullet}/>
              <Text style={styles.atsBulletViewContentText}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Text>
            </View>
            <View style={[globalStyles.fdr, globalStyles.mt14]}>
              <View style={styles.atsBullet}/>
              <Text style={styles.atsBulletViewContentText}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Text>
            </View>
          </View>

          <Pressable style={globalStyles.mt30} onPress={openModal}>
            <Text style={styles.atsViewTopLinkText}>Read our privacy
              policy</Text>
          </Pressable>
          <Button
              text="Agree and continue"
              buttonStyle={globalStyles.mt20}
              onPress={goToMobileNumberScreen}
          />

          <Modal isVisible={showModal} onBackdropPress={closeModal}>
            <View style={styles.modalContainer}>
              <View style={styles.headerView}>
                <Text style={styles.modalTitleText}>Privacy Policy</Text>
                <Pressable onPress={closeModal}>
                  <Icon
                      name="x"
                      size={25}
                      color="#ffffff"
                  />
                </Pressable>
              </View>
              <ScrollView>
                <View style={styles.termsContentView}>
                  <Text style={styles.contentText}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Etiam dignissim tristique libero vitae commodo. Duis rutrum
                    pretium mi, in viverra nulla elementum vitae. Pellentesque
                    convallis sem nec enim viverra, et bibendum augue dignissim.
                  </Text>
                  <Text style={styles.contentText1}>
                    Vestibulum ante ipsum primis in faucibus orci luctus et
                    ultrices posuere cubilia curae; Ut ultricies egestas
                    ultrices. Fusce turpis mi, pellentesque eget dui sed.
                  </Text>
                  <Text style={styles.contentText1}>
                    Vestibulum ante ipsum primis in faucibus orci luctus et
                    ultrices posuere cubilia curae; Ut ultricies egestas
                    ultrices. Fusce turpis mi, pellentesque eget dui sed.
                  </Text>
                  <Text style={styles.contentText1}>
                    Vestibulum ante ipsum primis in faucibus orci luctus et
                    ultrices posuere cubilia curae; Ut ultricies egestas
                    ultrices. Fusce turpis mi, pellentesque eget dui sed.
                  </Text>
                  <Text style={styles.contentText1}>
                    Vestibulum ante ipsum primis in faucibus orci luctus et
                    ultrices posuere cubilia curae; Ut ultricies egestas
                    ultrices. Fusce turpis mi, pellentesque eget dui sed.
                  </Text>
                  <Text style={styles.contentText1}>
                    Vestibulum ante ipsum primis in faucibus orci luctus et
                    ultrices posuere cubilia curae; Ut ultricies egestas
                    ultrices. Fusce turpis mi, pellentesque eget dui sed.
                  </Text>
                  <Text style={styles.contentText1}>
                    Vestibulum ante ipsum primis in faucibus orci luctus et
                    ultrices posuere cubilia curae; Ut ultricies egestas
                    ultrices. Fusce turpis mi, pellentesque eget dui sed.
                  </Text>
                  <Text style={styles.contentText1}>
                    Vestibulum ante ipsum primis in faucibus orci luctus et
                    ultrices posuere cubilia curae; Ut ultricies egestas
                    ultrices. Fusce turpis mi, pellentesque eget dui sed.
                  </Text>
                  <Text style={styles.contentText1}>
                    Vestibulum ante ipsum primis in faucibus orci luctus et
                    ultrices posuere cubilia curae; Ut ultricies egestas
                    ultrices. Fusce turpis mi, pellentesque eget dui sed.
                  </Text>
                </View>
              </ScrollView>
              <LinearGradient start={{x: 0, y: 1}} end={{x: 0, y: 0}} colors={[
                'rgba(255,255,255,1)',
                'rgba(255,255,255,0.4)']} style={styles.bottomGradient}/>
            </View>
          </Modal>
        </ScrollView> */}
        
      </SafeAreaView>
  );
};

export {AgreeTerms};
