
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const PROFILE_STORAGE_KEY = '@habitup_profile_data';
const PRIVACY_POLICY_URL =
  'https://itsvaleriaalvarez.github.io/habitup/privacidad.html';

const sections = [
  {
    title: 'Datos personales',
    options: ['Nombre', 'Apellido', 'Edad', 'Fecha de nacimiento', 'País / Región'],
  },
  {
    title: 'Datos de la cuenta',
    options: [
      'Correo electrónico',
      'Número de teléfono',
      'Cambiar contraseña',
      'Política de privacidad',
    ],
  },
  {
    title: 'Ajustes de estilo de vida',
    options: [
      'Actividad física',
      'Frecuencia de entrenamiento',
      'Horas de sueño',
      'Alimentación',
      'Consumo de agua',
    ],
  },
  {
    title: 'Programa personalizado',
    options: [
      'Objetivo principal',
      'Objetivos secundarios',
      'Días de entrenamiento',
      'Duración de las sesiones',
      'Recomendaciones',
    ],
  },
  {
    title: 'Informe de salud',
    options: [
      'Resumen de salud',
      'Historial de progreso',
      'Estadísticas semanales',
      'Estadísticas mensuales',
      'Evolución de hábitos',
    ],
  },
];

const accountFields = [
  'Correo electrónico',
  'Número de teléfono',
  'Cambiar contraseña',
];

const lifestyleFields = [
  'Actividad física',
  'Frecuencia de entrenamiento',
  'Horas de sueño',
  'Alimentación',
  'Consumo de agua',
];

const programFields = [
  'Objetivo principal',
  'Objetivos secundarios',
  'Días de entrenamiento',
  'Duración de las sesiones',
  'Recomendaciones',
];

export default function ProfileSections() {
  const [expanded, setExpanded] = useState<number | null>(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const router = useRouter();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const saved = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);
        if (saved) {
          setFormData(JSON.parse(saved));
        }
      } catch (error) {
        console.error('Error al cargar el perfil:', error);
      }
    };

    loadProfile();
  }, []);

  const handleFieldChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveProfile = async (sectionTitle: string) => {
    try {
      await AsyncStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify(formData)
      );

      Alert.alert(
        'Información guardada',
        `Los cambios en "${sectionTitle}" se guardaron correctamente.`
      );
    } catch (error) {
      Alert.alert(
        'Error al guardar',
        'No se pudo guardar la información. Intenta nuevamente.'
      );
    }
  };

  const openHealthOption = (option: string) => {
    if (option === 'Historial de progreso') {
      router.push({
        pathname: '/habit-evolution',
        params: { period: 'Mes' },
      });
      return;
    }

    if (option === 'Evolución de hábitos') {
      router.push({
        pathname: '/habit-evolution',
        params: { period: 'Semana' },
      });
      return;
    }

    const period =
      option === 'Estadísticas mensuales'
        ? 'Mes'
        : option === 'Estadísticas semanales'
          ? 'Semana'
          : 'Resumen';

    router.push({
      pathname: '/health-report',
      params: { period },
    });
  };

  return (
    <View style={styles.container}>
      {sections.map((section, index) => {
        const isExpanded = expanded === index;

        return (
          <View key={section.title} style={styles.card}>
            <Pressable
              onPress={() => setExpanded(isExpanded ? null : index)}
              accessibilityRole="button"
              accessibilityLabel={`${section.title}, ${
                isExpanded ? 'expandida' : 'contraída'
              }`}
              accessibilityState={{ expanded: isExpanded }}
            >
              <LinearGradient
                colors={
                  isExpanded
                    ? ['#F18701', '#FFF5E9']
                    : ['#8EAAEE', '#FFFFFF']
                }
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.header}
              >
                <Text style={styles.title}>{section.title}</Text>
                <Ionicons
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={21}
                  color={isExpanded ? '#FFFFFF' : '#0047D5'}
                  accessible={false}
                />
              </LinearGradient>
            </Pressable>

            {isExpanded && (
              <View style={styles.details}>
                {section.options.map((option) => {
                  const isTextField =
                    index === 0 ||
                    (index === 1 && accountFields.includes(option)) ||
                    (index === 2 && lifestyleFields.includes(option)) ||
                    (index === 3 && programFields.includes(option));

                  if (index === 4) {
                    return (
                      <Pressable
                        key={option}
                        accessibilityRole="button"
                        accessibilityLabel={`Abrir ${option}`}
                        style={styles.option}
                        onPress={() => openHealthOption(option)}
                      >
                        <Text style={styles.optionText}>{option}</Text>
                        <Ionicons
                          name="chevron-forward"
                          size={19}
                          color="#0047D5"
                          accessible={false}
                        />
                      </Pressable>
                    );
                  }

                  if (isTextField) {
                    return (
                      <TextInput
                        key={option}
                        value={formData[option] ?? ''}
                        onChangeText={(text) =>
                          handleFieldChange(option, text)
                        }
                        style={styles.input}
                        placeholder={option}
                        placeholderTextColor="#5C7CFA"
                        accessibilityLabel={option}
                        accessibilityHint={`Ingresa ${option.toLowerCase()}`}
                        keyboardType={
                          option === 'Edad' ||
                          option === 'Horas de sueño' ||
                          option === 'Consumo de agua' ||
                          option === 'Días de entrenamiento' ||
                          option === 'Duración de las sesiones'
                            ? 'numeric'
                            : option === 'Número de teléfono'
                              ? 'phone-pad'
                              : option === 'Correo electrónico'
                                ? 'email-address'
                                : 'default'
                        }
                        secureTextEntry={option === 'Cambiar contraseña'}
                        autoCapitalize={
                          option === 'Correo electrónico' ? 'none' : 'sentences'
                        }
                      />
                    );
                  }

                  return (
                    <Pressable
                      key={option}
                      accessibilityRole="button"
                      accessibilityLabel="Ver política de privacidad"
                      style={styles.option}
                      onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}
                    >
                      <Text style={styles.optionText}>{option}</Text>
                      <Ionicons
                        name="open-outline"
                        size={18}
                        color="#0047D5"
                        accessible={false}
                      />
                    </Pressable>
                  );
                })}

                {index < 4 && (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Guardar cambios de ${section.title}`}
                    style={styles.saveButton}
                    onPress={() => handleSaveProfile(section.title)}
                  >
                    <Text style={styles.saveButtonText}>
                      Guardar cambios
                    </Text>
                  </Pressable>
                )}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  card: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  header: {
    minHeight: 48,
    paddingHorizontal: 15,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
    flexShrink: 1,
  },
  details: {
    paddingTop: 12,
    paddingHorizontal: 5,
    gap: 9,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#0047D5',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 12,
    color: '#1C1C1C',
    backgroundColor: '#FFFFFF',
  },
  option: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#0047D5',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  optionText: {
    color: '#0047D5',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
    flexShrink: 1,
  },
  saveButton: {
    backgroundColor: '#B45309',
    minHeight: 48,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
