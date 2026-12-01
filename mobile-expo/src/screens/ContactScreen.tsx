import React, { useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { FadeInView } from '../components/FadeInView';
import { GoldButton } from '../components/GoldButton';
import { STUDIO_INFO } from '../data/studio';
import { COLORS, FONTS, RADII, SPACING } from '../theme/theme';

export const ContactScreen: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Aménagement');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const openExternal = async (url: string, fallbackMessage: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Information', fallbackMessage);
      }
    } catch {
      Alert.alert('Information', fallbackMessage);
    }
  };

  const handlePhone = () => {
    openExternal(
      STUDIO_INFO.phoneHref,
      `Appelez l’atelier au ${STUDIO_INFO.phoneDisplay}`
    );
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      'Bonjour MAISON ARCHI, je souhaite échanger au sujet d’un projet d’architecture.'
    );
    openExternal(
      `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${text}`,
      `WhatsApp disponible au ${STUDIO_INFO.whatsappDisplay}`
    );
  };

  const handleEmail = () => {
    openExternal(
      STUDIO_INFO.emailHref,
      `Écrivez-nous à ${STUDIO_INFO.email}`
    );
  };

  const handleMap = () => {
    const { latitude, longitude } = STUDIO_INFO.coordinates;
    const label = encodeURIComponent('MAISON ARCHI Casablanca');
    const url =
      Platform.OS === 'android'
        ? `geo:${latitude},${longitude}?q=${latitude},${longitude}(${label})`
        : `https://maps.google.com/?q=${latitude},${longitude}`;
    openExternal(url, STUDIO_INFO.address);
  };

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert(
        'Champs requis',
        'Veuillez renseigner votre nom, votre adresse e-mail et votre message.'
      );
      return;
    }
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <FadeInView delay={40}>
          <View style={styles.header}>
            <View style={styles.headerTopRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.kicker}>Atelier & Rendez-vous</Text>
                <Text style={styles.pageTitle}>Nous Contacter</Text>
              </View>
              <View style={styles.logoBadge}>
                <Image
                  source={require('../../assets/images/maison_archi_logo.png')}
                  style={styles.logoImage}
                  resizeMode="contain"
                />
              </View>
            </View>
            <Text style={styles.lead}>
              Échangez directement avec nos architectes par téléphone, WhatsApp, e-mail ou à notre agence à Casablanca.
            </Text>
          </View>
        </FadeInView>

        <FadeInView delay={100}>
          <View style={styles.actionsCard}>
            <Pressable onPress={handlePhone} style={styles.contactRow}>
              <View style={styles.iconCircle}>
                <Ionicons name="call-outline" size={20} color={COLORS.gold} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>Téléphone direct</Text>
                <Text style={styles.rowValue}>{STUDIO_INFO.phoneDisplay}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.inkMuted} />
            </Pressable>

            <Pressable onPress={handleWhatsApp} style={styles.contactRow}>
              <View style={styles.iconCircle}>
                <Ionicons name="logo-whatsapp" size={20} color={COLORS.gold} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>WhatsApp Conciergerie</Text>
                <Text style={styles.rowValue}>{STUDIO_INFO.whatsappDisplay}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.inkMuted} />
            </Pressable>

            <Pressable onPress={handleEmail} style={styles.contactRow}>
              <View style={styles.iconCircle}>
                <Ionicons name="mail-outline" size={20} color={COLORS.gold} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>E-mail officiel</Text>
                <Text style={styles.rowValue}>{STUDIO_INFO.email}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.inkMuted} />
            </Pressable>

            <Pressable
              onPress={handleMap}
              style={[styles.contactRow, { borderBottomWidth: 0 }]}
            >
              <View style={styles.iconCircle}>
                <Ionicons name="location-outline" size={20} color={COLORS.gold} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowLabel}>Localisation de l’agence</Text>
                <Text style={styles.rowValue}>{STUDIO_INFO.address}</Text>
              </View>
              <Ionicons name="navigate-outline" size={18} color={COLORS.inkMuted} />
            </Pressable>
          </View>
        </FadeInView>

        <FadeInView delay={160}>
          <View style={styles.socialsCard}>
            <Text style={styles.sectionTitle}>Réseaux sociaux</Text>
            <View style={styles.socialGrid}>
              {STUDIO_INFO.socials.map((social) => (
                <Pressable
                  key={social.id}
                  onPress={() => openExternal(social.url, social.handle)}
                  style={styles.socialButton}
                >
                  <Ionicons
                    name={
                      social.id === 'instagram'
                        ? 'logo-instagram'
                        : social.id === 'linkedin'
                        ? 'logo-linkedin'
                        : 'logo-pinterest'
                    }
                    size={18}
                    color={COLORS.navy}
                  />
                  <Text style={styles.socialLabel}>{social.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={220}>
          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>Demander une étude</Text>
            <Text style={styles.hoursText}>{STUDIO_INFO.hours}</Text>

            {submitted ? (
              <View style={styles.successBox}>
                <Ionicons
                  name="checkmark-circle"
                  size={24}
                  color={COLORS.gold}
                />
                <Text style={styles.successTitle}>Demande enregistrée</Text>
                <Text style={styles.successText}>
                  Un architecte chef de projet vous recontactera sous 24 heures ouvrées.
                </Text>
                <GoldButton
                  label="Envoyer un autre message"
                  onPress={() => setSubmitted(false)}
                  variant="outline"
                  style={{ marginTop: 12 }}
                />
              </View>
            ) : (
              <View style={styles.formFields}>
                <Text style={styles.inputLabel}>Nom complet</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Ex. Camille Laurent"
                  placeholderTextColor={COLORS.inkMuted}
                  style={styles.input}
                />

                <Text style={styles.inputLabel}>E-mail</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="camille@exemple.ma"
                  placeholderTextColor={COLORS.inkMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                />

                <Text style={styles.inputLabel}>Service envisagé</Text>
                <View style={styles.typeRow}>
                  {['Aménagement', 'Construction', 'Design 3D'].map((type) => {
                    const active = projectType === type;
                    return (
                      <Pressable
                        key={type}
                        onPress={() => setProjectType(type)}
                        style={[
                          styles.typeButton,
                          active && styles.typeButtonActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.typeText,
                            active && styles.typeTextActive,
                          ]}
                        >
                          {type}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                <Text style={styles.inputLabel}>Votre projet</Text>
                <TextInput
                  value={message}
                  onChangeText={setMessage}
                  placeholder="Surface, ville et calendrier souhaité..."
                  placeholderTextColor={COLORS.inkMuted}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  style={[styles.input, styles.textArea]}
                />

                <GoldButton
                  label="Transmettre ma demande"
                  onPress={handleSubmit}
                  variant="navy"
                  iconName="send-outline"
                  style={{ marginTop: 8 }}
                />
              </View>
            )}
          </View>
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.ivory,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  logoBadge: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.md,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  logoImage: {
    width: 78,
    height: 38,
  },
  kicker: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    color: COLORS.gold,
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  pageTitle: {
    fontFamily: FONTS.displayBold,
    fontSize: 32,
    color: COLORS.navy,
  },
  lead: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.inkMuted,
    marginTop: 6,
  },
  actionsCard: {
    marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    color: COLORS.inkMuted,
  },
  rowValue: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    color: COLORS.navy,
    marginTop: 2,
  },
  socialsCard: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionTitle: {
    fontFamily: FONTS.displaySemiBold,
    fontSize: 22,
    color: COLORS.navy,
    marginBottom: 10,
  },
  socialGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  socialButton: {
    flex: 1,
    minHeight: 46,
    backgroundColor: COLORS.beige,
    borderRadius: RADII.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  socialLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    color: COLORS.navy,
  },
  formCard: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  hoursText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12.5,
    color: COLORS.inkMuted,
    marginBottom: 16,
  },
  formFields: {
    gap: 10,
  },
  inputLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    color: COLORS.navy,
    marginTop: 4,
  },
  input: {
    minHeight: 46,
    backgroundColor: COLORS.ivory,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    color: COLORS.navy,
  },
  textArea: {
    minHeight: 100,
    paddingTop: 12,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  typeButton: {
    flex: 1,
    minHeight: 40,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.ivory,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeButtonActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  typeText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: COLORS.inkMuted,
  },
  typeTextActive: {
    color: COLORS.goldLight,
  },
  successBox: {
    backgroundColor: COLORS.ivory,
    borderRadius: RADII.md,
    padding: SPACING.lg,
    alignItems: 'center',
  },
  successTitle: {
    fontFamily: FONTS.displayBold,
    fontSize: 22,
    color: COLORS.navy,
    marginTop: 8,
  },
  successText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.inkMuted,
    textAlign: 'center',
    marginTop: 6,
  },
});
